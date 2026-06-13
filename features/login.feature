Feature: Login
  As a shopper
  I want to sign in
  So that I can start shopping

  Background:
    Given I am on the login page

  Scenario: Standard user signs in successfully
    When I log in as "standard_user" with password "secret_sauce"
    Then I should land on the inventory page

  Scenario Outline: Sign-in is blocked for invalid attempts
    When I log in as "<user>" with password "<password>"
    Then I should see an error containing "<message>"

    Examples:
      | user            | password     | message      |
      | locked_out_user | secret_sauce | locked out   |
      | standard_user   | wrong_pass   | do not match |
