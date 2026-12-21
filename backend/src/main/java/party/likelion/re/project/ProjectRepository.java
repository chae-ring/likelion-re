package party.likelion.re.project;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRepository extends JpaRepository<Project, String> {

	List<Project> findByEvent(String event);
}
