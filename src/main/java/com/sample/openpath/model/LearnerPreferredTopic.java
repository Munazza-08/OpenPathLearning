
package com.sample.openpath.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "learner_preferred_topics")
@Getter
@Setter
@NoArgsConstructor
public class LearnerPreferredTopic {

    @EmbeddedId
    private LearnerPreferredTopicId id;

    @MapsId("preferenceId")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "preference_id")
    private LearnerPreference preference;

    @MapsId("topicId")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "topic_id")
    private Topic topic;
}
