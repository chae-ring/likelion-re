package party.likelion.re.project;

import com.fasterxml.jackson.annotation.JsonCreator;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Project {

	@Id
	private String id;
	private String name;
	private String event;
	private String field;
	@Column(length = 1000)
	private String summary;
	@Column(length = 1000)
	private String features;
	@Column(length = 1000)
	private String keywords;
	private String link;

	protected Project() {
	}

	@JsonCreator
	public Project(String id, String name, String event, String field, String summary, String features,
			String keywords, String link) {
		this.id = id;
		this.name = name;
		this.event = event;
		this.field = field;
		this.summary = summary;
		this.features = features;
		this.keywords = keywords;
		this.link = link;
	}

	public String getId() {
		return id;
	}

	public String getName() {
		return name;
	}

	public String getEvent() {
		return event;
	}

	public String getField() {
		return field;
	}

	public String getSummary() {
		return summary;
	}

	public String getFeatures() {
		return features;
	}

	public String getKeywords() {
		return keywords;
	}

	public String getLink() {
		return link;
	}
}
