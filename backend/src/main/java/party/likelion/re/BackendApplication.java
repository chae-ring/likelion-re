package party.likelion.re;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication app = new SpringApplication(BackendApplication.class);
		// Gemini 키가 있을 때만 AI 설정(application-ai.properties)을 켠다.
		String key = System.getenv("GEMINI_API_KEY");
		if (key != null && !key.isBlank()) {
			app.setAdditionalProfiles("ai");
		}
		app.run(args);
	}
}
