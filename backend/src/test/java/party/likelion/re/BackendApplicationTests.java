package party.likelion.re;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

/** 키 없이(키워드 모드) 실제 서버 구성을 띄워 API 를 확인한다. */
@SpringBootTest
@AutoConfigureMockMvc
class BackendApplicationTests {

	@Autowired
	MockMvc mvc;

	@Test
	void 첫_주소는_사이트로_보낸다() throws Exception {
		mvc.perform(get("/")).andExpect(redirectedUrl("https://chae-ring.github.io/likelion-re/"));
	}

	@Test
	void 프로젝트_10건을_돌려준다() throws Exception {
		mvc.perform(get("/projects")).andExpect(status().isOk()).andExpect(jsonPath("$.length()").value(10));
		mvc.perform(get("/projects/none")).andExpect(status().isNotFound());
	}

	@Test
	void 스터디_자료를_돌려준다() throws Exception {
		mvc.perform(get("/study-materials")).andExpect(jsonPath("$.length()").value(4));
	}

	@Test
	void 키가_없으면_키워드로_검색한다() throws Exception {
		mvc.perform(post("/ai/search").contentType(MediaType.APPLICATION_JSON)
				.content("{\"question\":\"Spring Boot로 만든 프로젝트 찾아줘\"}"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.mode").value("keyword"))
				.andExpect(jsonPath("$.sources[?(@.name == 'MCMoments')]").exists());
	}

	@Test
	void 빈_질문은_거절한다() throws Exception {
		mvc.perform(post("/ai/search").contentType(MediaType.APPLICATION_JSON).content("{\"question\":\" \"}"))
				.andExpect(status().isBadRequest());
	}
}
