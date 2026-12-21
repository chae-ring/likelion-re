package party.likelion.re.ai;

/** 검색 대상 한 건. 프로젝트와 활동 기록을 같은 모양으로 맞춘다. */
public record Doc(String id, String name, String type, String summary, String details, String keywords,
		String link) {

	String text() {
		return "[" + type + "] " + name + "\n" + summary + "\n" + details + "\n" + keywords;
	}
}
