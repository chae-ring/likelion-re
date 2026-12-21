package party.likelion.re.ai;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.stream.IntStream;

import org.junit.jupiter.api.Test;
import org.springframework.ai.embedding.Embedding;
import org.springframework.ai.embedding.EmbeddingModel;
import org.springframework.ai.embedding.EmbeddingRequest;
import org.springframework.ai.embedding.EmbeddingResponse;
import org.springframework.beans.factory.ObjectProvider;

import party.likelion.re.activity.Activity;
import party.likelion.re.activity.ActivityRepository;
import party.likelion.re.project.ProjectRepository;

class RetrieverTests {

	@Test
	@SuppressWarnings("unchecked")
	void 시작할_때_임베딩이_실패하면_다음_질문_때_다시_만든다() {
		Activity activity = mock(Activity.class);
		when(activity.getId()).thenReturn("a1");
		when(activity.getName()).thenReturn("반나나");
		ActivityRepository activities = mock(ActivityRepository.class);
		when(activities.findAll()).thenReturn(List.of(activity));

		int[] calls = { 0 };
		EmbeddingModel model = mock(EmbeddingModel.class, invocation -> {
			if (invocation.getMethod().isDefault()) {
				return invocation.callRealMethod();
			}
			// 추상 메서드는 둘: 문서 하나를 임베딩하는 embed(Document) 와 call(요청)
			if (!invocation.getMethod().getName().equals("call")) {
				return new float[] { 1f, 0f };
			}
			if (++calls[0] == 1) {
				throw new IllegalStateException("처음에는 실패");
			}
			EmbeddingRequest request = invocation.getArgument(0);
			return new EmbeddingResponse(IntStream.range(0, request.getInstructions().size())
					.mapToObj(i -> new Embedding(new float[] { 1f, 0f }, i))
					.toList());
		});
		ObjectProvider<EmbeddingModel> provider = mock(ObjectProvider.class);
		when(provider.getIfAvailable()).thenReturn(model);

		Retriever retriever = new Retriever(mock(ProjectRepository.class), activities, provider);
		retriever.run(null);

		// 질문에 겹치는 단어가 없어 키워드 검색이라면 비어 있다. 벡터가 다시 만들어졌을 때만 찾는다.
		assertThat(retriever.find("친구랑 어디서 만나지")).extracting(Doc::name).containsExactly("반나나");
	}
}
