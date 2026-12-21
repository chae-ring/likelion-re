package party.likelion.re.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/** GitHub Pages 화면에서 이 서버를 부를 수 있게 허용한다. */
@Configuration
public class WebConfig implements WebMvcConfigurer {

	private final String[] origins;

	public WebConfig(@Value("${app.cors.origins}") String[] origins) {
		this.origins = origins;
	}

	/** 서버 주소로 바로 들어온 사람은 사이트로 보낸다. */
	@Override
	public void addViewControllers(ViewControllerRegistry registry) {
		registry.addRedirectViewController("/", "https://chae-ring.github.io/likelion-re/");
	}

	@Override
	public void addCorsMappings(CorsRegistry registry) {
		registry.addMapping("/**").allowedOrigins(origins).allowedMethods("GET", "POST");
	}
}
