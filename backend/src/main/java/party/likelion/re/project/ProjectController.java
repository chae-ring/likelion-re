package party.likelion.re.project;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/projects")
public class ProjectController {

	private final ProjectRepository projects;

	public ProjectController(ProjectRepository projects) {
		this.projects = projects;
	}

	@GetMapping
	public List<Project> list(@RequestParam(required = false) String event) {
		return event == null ? projects.findAll() : projects.findByEvent(event);
	}

	@GetMapping("/{id}")
	public Project get(@PathVariable String id) {
		return projects.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "프로젝트가 없습니다."));
	}
}
