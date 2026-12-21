package party.likelion.re.activity;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ActivityController {

	private final ActivityRepository activities;

	public ActivityController(ActivityRepository activities) {
		this.activities = activities;
	}

	@GetMapping("/activities")
	public List<Activity> list(@RequestParam(required = false) String category) {
		return category == null ? activities.findAll() : activities.findByCategory(category);
	}

	@GetMapping("/study-materials")
	public List<Activity> studyMaterials() {
		return activities.findByCategory("스터디");
	}
}
