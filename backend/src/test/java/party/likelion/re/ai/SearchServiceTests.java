package party.likelion.re.ai;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.util.List;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.ai.chat.model.Generation;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.beans.factory.ObjectProvider;

class SearchServiceTests {

	private final Retriever retriever = mock(Retriever.class);
	private final ChatModel model = mock(ChatModel.class);

	@SuppressWarnings("unchecked")
	private final ObjectProvider<ChatModel> provider = mock(ObjectProvider.class);

	private SearchService service() {
		when(provider.getIfAvailable()).thenReturn(model);
		when(retriever.find(any())).thenReturn(List.of(new Doc("p", "반나나", "중앙해커톤", "약속 장소 추천", "", "지도", "#")));
		return new SearchService(retriever, provider);
	}

	@Test
	void 찾은_기록을_넣어_LLM에게_묻는다() {
		SearchService service = service();
		ArgumentCaptor<Prompt> prompt = ArgumentCaptor.forClass(Prompt.class);
		when(model.call(prompt.capture()))
				.thenReturn(new ChatResponse(List.of(new Generation(new AssistantMessage("반나나가 있어요.")))));

		SearchService.Answer answer = service.search("지도 프로젝트?");

		assertThat(answer.mode()).isEqualTo("rag");
		assertThat(answer.answer()).isEqualTo("반나나가 있어요.");
		assertThat(prompt.getValue().getContents()).contains("약속 장소 추천", "지도 프로젝트?");
	}

	@Test
	void LLM이_실패하면_검색_결과만_돌려준다() {
		SearchService service = service();
		when(model.call(any(Prompt.class))).thenThrow(new IllegalStateException("quota"));

		SearchService.Answer answer = service.search("지도 프로젝트?");

		assertThat(answer.mode()).isEqualTo("keyword");
		assertThat(answer.sources()).hasSize(1);
	}
}
