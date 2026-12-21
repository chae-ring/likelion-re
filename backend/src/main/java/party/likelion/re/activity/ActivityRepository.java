package party.likelion.re.activity;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ActivityRepository extends JpaRepository<Activity, String> {

	List<Activity> findByCategory(String category);
}
