package com.interviewforge.model;

import jakarta.persistence.*;

@Entity
@Table(name = "questions", indexes = {
    @Index(name = "idx_questions_filter", columnList = "role_id, difficulty, category")
})
public class Question {
    @Id
    @Column(length = 20)
    private String id;

    @Column(name = "role_id", nullable = false, length = 40)
    private String roleId;

    @Column(nullable = false, length = 60)
    private String category;

    @Column(nullable = false, length = 15)
    private String difficulty;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String prompt;

    @Column(name = "starter_code", columnDefinition = "TEXT")
    private String starterCode;

    @Column(name = "is_bookmarked", nullable = false)
    private boolean bookmarked = false;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getRoleId() { return roleId; }
    public void setRoleId(String roleId) { this.roleId = roleId; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getPrompt() { return prompt; }
    public void setPrompt(String prompt) { this.prompt = prompt; }
    public String getStarterCode() { return starterCode; }
    public void setStarterCode(String starterCode) { this.starterCode = starterCode; }
    public boolean isBookmarked() { return bookmarked; }
    public void setBookmarked(boolean bookmarked) { this.bookmarked = bookmarked; }
}
