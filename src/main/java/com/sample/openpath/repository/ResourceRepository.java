
package com.sample.openpath.repository;

import com.sample.openpath.model.Resource;
import com.sample.openpath.enums.ResourceStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ResourceRepository extends JpaRepository<Resource, Long> {

    List<Resource> findByStatus(ResourceStatus status);

    List<Resource> findByContributorUserId(Long userId);

    List<Resource> findByTopicTopicIdAndStatus(
            Long topicId, ResourceStatus status);

    List<Resource> findByLanguageAndLearningLevelAndStatus(
            String language,
            String learningLevel,
            ResourceStatus status
    );
    long countByContributorUserId(Long userId);

    long countByContributorUserIdAndStatus(
            Long userId,
            ResourceStatus status
    );

    List<Resource> findTop5ByContributorUserIdOrderByResourceIdDesc(
            Long userId
    );
}
