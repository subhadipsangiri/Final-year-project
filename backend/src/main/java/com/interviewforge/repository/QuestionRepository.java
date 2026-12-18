package com.interviewforge.repository;

import com.interviewforge.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, String> {
    List<Question> findByRoleId(String roleId);
    List<Question> findByDifficulty(String difficulty);
    List<Question> findByRoleIdAndDifficulty(String roleId, String difficulty);
}
