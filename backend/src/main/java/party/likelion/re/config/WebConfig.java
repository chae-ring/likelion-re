package party.likelion.re.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/** GitHub Pages 화면에서 이 서버를 부를 수 있게 허용한다. */
@Configuration
public class WebConfig implements WebMvcConfigurer {

	private final String[] origins;

	public WebConfig(@Value("${app.cors.origins}") String[] origins) {
		this.origins = origins;
	}

	@Override
	public void addCorsMappings(CorsRegistry registry) {
		registry.addMapping("/**").allowedOrigins(origins).allowedMethods("GET", "POST");
	}
}
