
package com.sample.openpath.model;
import java.util.Set;
import java.util.HashSet;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "learner_preferences")
@Getter
@Setter
@NoArgsConstructor
public class LearnerPreference {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "preference_id")
    private Long preferenceId;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "language", nullable = false)
    private String language;

    @Column(name = "learning_level", nullable = false)
    private String learningLevel;

    @Column(name = "internet_speed", precision = 10, scale = 2)
    private BigDecimal internetSpeed;
    @ManyToMany
    @JoinTable(
        name = "learner_preferred_topics",
        joinColumns = @JoinColumn(name = "preference_id"),
        inverseJoinColumns = @JoinColumn(name = "topic_id")
    )
    private Set<Topic> preferredTopics = new HashSet<>();
}
