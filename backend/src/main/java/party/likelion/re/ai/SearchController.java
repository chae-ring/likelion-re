package party.likelion.re.ai;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class SearchController {

	public record Question(@NotBlank @Size(max = 200) String question) {
	}

	private final SearchService search;
	private final RateLimiter limiter;

	public SearchController(SearchService search, RateLimiter limiter) {
		this.search = search;
		this.limiter = limiter;
	}

	@PostMapping("/ai/search")
	public SearchService.Answer search(@Valid @RequestBody Question request) {
		if (!limiter.allow()) {
			throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "잠시 후 다시 시도해 주세요.");
		}
		return search.search(request.question());
	}
}
