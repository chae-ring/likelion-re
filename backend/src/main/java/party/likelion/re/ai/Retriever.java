package party.likelion.re.ai;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.document.Document;
import org.springframework.ai.embedding.EmbeddingModel;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.SimpleVectorStore;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import party.likelion.re.activity.ActivityRepository;
import party.likelion.re.project.ProjectRepository;

/**
 * 질문과 가까운 기록을 고른다.
 * 임베딩 모델이 있으면 벡터 유사도, 없거나 실패하면 키워드 점수로 찾는다.
 * 벡터는 지금은 메모리에 둔다(기록 수십 건). 늘어나면 pgvector 로 바꾼다.
 */
@Component
@Order(2)
public class Retriever implements ApplicationRunner {

	private static final Logger log = LoggerFactory.getLogger(Retriever.class);
	private static final int TOP_K = 5;
	private static final long RETRY_MILLIS = 60_000;

	private final ProjectRepository projects;
	private final ActivityRepository activities;
	private final ObjectProvider<EmbeddingModel> embeddingModel;

	// 서버가 뜬 직후에도 요청이 올 수 있어, 다 만든 뒤 통째로 바꿔 끼운다.
	private volatile Map<String, Doc> docs = Map.of();
	private volatile SimpleVectorStore vectors;
	private long lastRetry;

	public Retriever(ProjectRepository projects, ActivityRepository activities,
			ObjectProvider<EmbeddingModel> embeddingModel) {
		this.projects = projects;
		this.activities = activities;
		this.embeddingModel = embeddingModel;
	}

	@Override
	public void run(ApplicationArguments args) {
		Map<String, Doc> loaded = new LinkedHashMap<>();
		projects.findAll().forEach(p -> add(loaded, new Doc(p.getId(), p.getName(), p.getEvent(), p.getSummary(),
				p.getFeatures(), p.getKeywords(), p.getLink())));
		activities.findAll().forEach(a -> add(loaded, new Doc(a.getId(), a.getName(), a.getCategory(), a.getSummary(), "",
				a.getKeywords(), a.getLink())));
		docs = loaded;
		index();
	}

	private void index() {
		EmbeddingModel model = embeddingModel.getIfAvailable();
		if (model == null) {
			return;
		}
		try {
			SimpleVectorStore store = SimpleVectorStore.builder(model).build();
			store.add(docs.values().stream().map(d -> new Document(d.id(), d.text(), Map.of())).toList());
			vectors = store;
		}
		catch (RuntimeException e) {
			log.warn("임베딩에 실패해 키워드 검색을 사용합니다. 다음 질문 때 다시 시도합니다.", e);
		}
	}

	/** 서버가 뜰 때 임베딩이 실패했으면 질문이 들어올 때 다시 만든다. 무료 한도를 아끼려고 1분에 한 번만 한다. */
	private synchronized void retryIndex() {
		long now = System.currentTimeMillis();
		if (vectors == null && !docs.isEmpty() && now - lastRetry >= RETRY_MILLIS) {
			lastRetry = now;
			index();
		}
	}

	private static void add(Map<String, Doc> target, Doc doc) {
		target.put(doc.id(), doc);
	}

	public List<Doc> find(String question) {
		if (vectors == null) {
			retryIndex();
		}
		if (vectors != null) {
			try {
				return vectors.similaritySearch(SearchRequest.builder().query(question).topK(TOP_K).build())
						.stream()
						.map(found -> docs.get(found.getId()))
						.toList();
			}
			catch (RuntimeException e) {
				log.warn("벡터 검색에 실패해 키워드 검색을 사용합니다.", e);
			}
		}
		return byKeyword(question);
	}

	private List<Doc> byKeyword(String question) {
		List<String> words = Arrays.stream(question.toLowerCase(Locale.ROOT).split("[^a-z0-9가-힣]+"))
				.map(w -> w.length() > 2 ? w.replaceAll("(으로|에서|로|을|를|은|는|이|가|의)$", "") : w)
				.filter(w -> w.length() > 1 && !List.of("프로젝트", "서비스", "찾아줘", "알려줘", "만든").contains(w))
				.toList();
		record Scored(Doc doc, long score) {
		}
		List<Scored> scored = new ArrayList<>();
		for (Doc doc : docs.values()) {
			String text = doc.text().toLowerCase(Locale.ROOT);
			long score = words.stream().filter(text::contains).count();
			if (score > 0) {
				scored.add(new Scored(doc, score));
			}
		}
		return scored.stream()
				.sorted(Comparator.comparingLong(Scored::score).reversed())
				.limit(TOP_K)
				.map(Scored::doc)
				.toList();
	}
}
