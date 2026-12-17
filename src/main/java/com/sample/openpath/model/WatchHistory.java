
package com.sample.openpath.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "watch_history")
@Getter
@Setter
@NoArgsConstructor
public class WatchHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "history_id")
    private Long historyId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "resource_id", nullable = false)
    private Resource resource;

    @Column(name = "progress_percentage")
    private Double progressPercentage = 0.0;

    @Column(name = "last_position_seconds")
    private Long lastPositionSeconds = 0L;

    @Column(name = "completed")
    private boolean completed = false;

    @Column(name = "last_accessed_at")
    private LocalDateTime lastAccessedAt;
}
