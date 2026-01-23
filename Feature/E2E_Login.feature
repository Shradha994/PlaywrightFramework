Feature: E2E Login to Lambda Test Portal

  Background:
    Given User is on the Lambda Test login page

  Scenario Outline: User can login with valid credentials
    When User enters email as "<email>"
    And User enters password as "<password>"
    And User clicks the Login button
    Then User should be logged in successfully

    Examples:
      | email                    | password |
      | shradha.test88@gmail.com | test     |
      | jane.smith@example.com   | password123 |
