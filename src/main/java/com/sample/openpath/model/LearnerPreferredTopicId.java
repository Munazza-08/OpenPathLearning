
package com.sample.openpath.model;

import java.io.Serializable;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.Objects;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LearnerPreferredTopicId implements Serializable {

    private Long preferenceId;

    private Long topicId;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof LearnerPreferredTopicId)) return false;

        LearnerPreferredTopicId that =
                (LearnerPreferredTopicId) o;

        return Objects.equals(preferenceId, that.preferenceId)
                && Objects.equals(topicId, that.topicId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(preferenceId, topicId);
    }
}
