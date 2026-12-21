package party.likelion.re.activity;

import com.fasterxml.jackson.annotation.JsonCreator;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;

/** 행사 · 스터디 · 회고 기록 */
@Entity
public class Activity {

	@Id
	private String id;
	private String name;
	private String category;
	@Column(length = 2000)
	private String summary;
	@Column(length = 1000)
	private String keywords;
	private String link;

	protected Activity() {
	}

	@JsonCreator
	public Activity(String id, String name, String category, String summary, String keywords, String link) {
		this.id = id;
		this.name = name;
		this.category = category;
		this.summary = summary;
		this.keywords = keywords;
		this.link = link;
	}

	public String getId() {
		return id;
	}

	public String getName() {
		return name;
	}

	public String getCategory() {
		return category;
	}

	public String getSummary() {
		return summary;
	}

	public String getKeywords() {
		return keywords;
	}

	public String getLink() {
		return link;
	}
}
