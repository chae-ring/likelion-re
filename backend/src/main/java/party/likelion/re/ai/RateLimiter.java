package party.likelion.re.ai;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/** 누구나 부를 수 있는 API 라서, LLM 무료 한도가 바로 닳지 않게 1분당 전체 호출 수를 막는다. */
@Component
public class RateLimiter {

	private final int perMinute;
	private long minute;
	private int count;

	public RateLimiter(@Value("${app.ai.requests-per-minute}") int perMinute) {
		this.perMinute = perMinute;
	}

	public synchronized boolean allow() {
		long now = System.currentTimeMillis() / 60_000;
		if (now != minute) {
			minute = now;
			count = 0;
		}
		return ++count <= perMinute;
	}
}
