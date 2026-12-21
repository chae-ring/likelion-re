package party.likelion.re.config;

import java.io.InputStream;
import java.util.List;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.annotation.Order;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import party.likelion.re.activity.Activity;
import party.likelion.re.activity.ActivityRepository;
import party.likelion.re.project.Project;
import party.likelion.re.project.ProjectRepository;
import tools.jackson.databind.json.JsonMapper;

/** seed.json 을 DB 에 넣는다. id 가 같으면 덮어쓰므로 여러 번 실행해도 중복되지 않는다. */
@Component
@Order(1)
public class SeedData implements ApplicationRunner {

	record Seed(List<Project> projects, List<Activity> activities) {
	}

	private final ProjectRepository projects;
	private final ActivityRepository activities;
	private final JsonMapper json;

	public SeedData(ProjectRepository projects, ActivityRepository activities, JsonMapper json) {
		this.projects = projects;
		this.activities = activities;
		this.json = json;
	}

	@Override
	public void run(ApplicationArguments args) throws Exception {
		try (InputStream in = new ClassPathResource("seed.json").getInputStream()) {
			Seed seed = json.readValue(in, Seed.class);
			projects.saveAll(seed.projects());
			activities.saveAll(seed.activities());
		}
	}
}
