Feature: Login

  Scenario: Login with valid credentials
    Given user has valid "jane_smith" and "MySecret!45"
    When the user logs in 
    Then the user should be logged in successfully