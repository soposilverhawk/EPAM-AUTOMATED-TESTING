Feature: EPAM website navigation

  Background:
    Given I am on the EPAM home page

  Scenario: Home page has the correct title
    Then the page title should be "EPAM | Software Engineering & Product Development Services"

  Scenario: Burger menu can be opened
    When I open the burger menu
    Then the burger menu content should be displayed

  Scenario: Search panel can be opened
    When I open the search
    Then the search panel should be displayed

  Scenario: User navigates to the Careers page
    When I click the "/careers" top navigation link
    And I click the career button
    Then the page title should be "Discover Exciting Job Opportunities | EPAM Careers"

  Scenario Outline: User navigates via the top navigation
    When I click the "<link>" top navigation link
    Then the page title should be "<title>"

    Examples:
      | link      | title          |
      | /services | Services \| EPAM |
      | /about    | One of the Fastest-Growing Public Tech Companies \| About EPAM    |