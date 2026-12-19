# CHANGELOG

## 1.4.7 (2026-12-19)
 - Added clear ("×") button for date filters in tables and widened date filter inputs so the full year fits -> aquality-automation/aquality-tracking#156
 - Fixed missing pagination on Administration -> Users when there are more than 10 users -> aquality-automation/aquality-tracking#161
 - Fixed incorrect `test_suite=[object Object]` query parameter sent in `/api/stats/testrun` and `/api/testrun` requests -> aquality-automation/aquality-tracking#151
 - Fixed header alignment for the right-side user menu and icons
 - Upgraded `jspdf` to `^2.5.1` and `jspdf-autotable` to `^3.5.31` (removed broken `file-saver` git dependency) and fixed `Issue` column header wrapping in PDF reports
 - Updated `package-lock.json` to `lockfileVersion: 1` (Node 10 / npm 6) so `npm ci` and Docker builds work cleanly
 - Switched e2e `Dockerfile` to Chrome for Testing 114 and added `.dockerignore`
 - Fixed `rm -rm` typo in `runTests.sh` and expanded unit test mocks in `auth.service.spec.ts`

## 1.4.6
 - fixed csv properties mapping for testrun-list 'Results As CSV' export

## 1.4.5
 - onlyWithIssues parameter is added for testrunstatistic for issues page

## 1.4.4 (2024-10-04)
  fixed issues:
  aquality-automation/aquality-tracking#145
  aquality-automation/aquality-tracking#144
  aquality-automation/aquality-tracking#143
  aquality-automation/aquality-tracking#142
  aquality-automation/aquality-tracking#140
  aquality-automation/aquality-tracking#136
  aquality-automation/aquality-tracking#102

## 1.4.3 (2023-07-10)
 - Changed the logic of the Affected Tests Amount column on the Issues List page, so it is adaptive to the filtering in the Test Runs column now

## 1.3.0 (2021-02-26)
 - Added feature that allows to link aquality entities (tests, issues and test runs) with 3rd party systems like Jira, Xray, TestRail and etc. In this version only Jira and Xray support has been added.

## 1.2.2 (2021-01-19)
 - Fix of an issue with switching between detailed/non-detailed view on the dashboard

## 1.2.1 (2021-01-17)
 - Fix [[BUG] on a dashboard page cannot delete a dashboard](https://github.com/aquality-automation/aquality-tracking/issues/130)

## 1.2.0 (2020-12-15)
 - Fix [Test result view is empty if it was opened by shared link or by opening in new tab] (https://github.com/aquality-automation/aquality-tracking/issues/126)
 - Fix [Select items on the page] (https://github.com/aquality-automation/aquality-tracking/issues/127)
 
## 1.1.0 (2020-12-02)
- added starttls email option
- fixed logic of disanling username and password fields
- fixed notification modal to use two-way binding

## 1.0.4 (2020-10-02)
Changes:
 - Added PDF report for milestone -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/110)
 
Bugfixes:
 - Fixed issue with routing (switched to Hash location strategy) -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/124)
 
## 1.0.3 (2020-09-15)
Bugfixes:
 - Fixed issue with uploading attachments into audit

## 1.0.2 (2020-09-09)
Changes:
  - Add Attachments for Test Result -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/102)

## 1.0.1 (2020-08-18)
Changes:
  - Imports view simplified and redesigned

## 1.0.0 (2020-07-28)

Features:
  - Migrate to Angular 9 -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/101)
  - Add Execution environment column to Test History table -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/107)

Bugfixes:
  - [API] /api/public/test/create-or-update does not update list of suites -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/105)
  - External issue link is incorrect on Issues table -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/108)
  - Import is blocked when invalid regular expression was saved for issue -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/103)

## 0.3.10 (2020-05-17)

Features:
  - Update Tests to use Admin API to create preconditions -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/100)
  - Dashboard: My open Issues -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/74)
  - Cannot open external issue from Modal and View of Issue -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/96)
  - Test run Bulk Delete -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/91)

Bugfixes:
  - Test run View Page performance is bad -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/99)
  - API Token page: Link to Aquality Tracking API leads to null -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/84)
  - External Link does not work on Issues List -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/97)
  - Test page design is broken if steps are empty -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/94)

## 0.3.9 (2020-04-21)

Features:
  - Migrate results info to issues -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/82)
  - Migrate predefined Resolutions to issues -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/83)
  - Issue -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/69)
  - Test Run: Auto Fill Results on issue creation -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/77)
  - Issues List Page -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/75)
  - add Failed test cases column(count) to Test Runs table -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/92)

## 0.3.8 (2020-03-11)

Features:
  - Test Run List: Add posibility to filter by Inactive Milestone -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/73)
  - Mark import af failed when import is failed  -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/79)

Bugfixes:
  - Test Runs: Fix Filter for No Resolution Column -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/22)
  - Test Run View: Chart is not updated when user updating results in a bulk -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/78)
  
## 0.3.7 (2020-03-02)

Features:
  - Improve Test Run and Test List page performance -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/71)
  - Exclude Debug results from last results column -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/70)
  - Milestone: Add selected Suites to milestone -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/63)
  - Milestone: Add not executed suites -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/64)
  - Milestone: Add Due Date to Milestone. -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/61)
  - Milestone: Add possibility to Close Milestone. -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/62)
  - Test Runs List: Add possibility to Add milestone from Test Runs List. -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/59)

  Bugfixes:
  - Fixed for downloading audits results from Audits Dashboard -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/51)

## 0.3.6 (2020-02-24)

Features:
  - Move Administration to main Menu bar to make it more visible -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/58)
  - Test Run view: Add stability indicator -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/60)
  - Add 'Show resolution slider' for Test Runs chart -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/43)
  - Move to Bootstrap 4.4.1 -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/66)

Bugfixes:
  - Csv export with special symbols -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/36)

## 0.3.5 (2020-02-15)

Features:
  - Exclude Debug testruns from graph on test runs list -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/46)
  - Import: Mark import as debug -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/47)
  - Milestone View: Add functionality that displays the latest results of the tests from the test runs -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/11)
  - List of predefined Resolutions -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/26)
  - Add JUnit 5 support -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/33)
  - Add posibility to Finish Test Run Manually -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/21)

Bugfixes:
  - Cannot remove milestone from TestRun -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/50)
  - Refactored Permissions service
  - Test Runs: Filter by Start Time date From doesn't work -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/38)

## 0.3.4 (2019-12-10)

Features:
  - Remove Customers Feature -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/25)
  - Add 'Steps' label into Test page -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/31)
  - Add ID column to Suites List -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/18)
  - Add possibility to sync testsuites according to Not Executed results -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/32)
  - Add Executor and Pass Rate column to Test Run List table -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/41)

Bugfixes:
  - It should not be possible to delete Customer that assigned to the projects -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/9)
  - Link "View on Aquality Tracking" in report email is broken -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/30)
  - Link from the audit email notification is invalid -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/13)
  - Audits feature is visible when disabled -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/24)
  - All available test are shown in tests list after updating Suite for some test -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/27)
  - There is no scrolling in dashboard configuration -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/14)
  - Empty line on dashboard if suite have no data -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/15)
  - Suites Dashboard: Data refresh working wrong with empty cards -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/40)
  - Suites Dashboard: Data is not updated for empty cards -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/39)

## 0.3.3 (2019-11-16)

Features:
  - Rename Import Token to API Token -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/23)
  - Steps Feature -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/46)
  - Regex Search by Errors for Import -> [View Issue](https://github.com/aquality-automation/aquality-tracking/issues/17)

Bugfixes:
  - Suite Matrix does not work -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/18)
  - Local Manager can see Local Permissions page -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/22)
  - Test View: Suite link leads to 404 page -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/39)
  - Redirection was wrong when token expired

## 0.3.2 (2019-09-10)

Features:

  - Report an issue now redirecting to Github -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/28)
  - Import: NUnit V3 add possibility to import with fullname test name  -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/27)
  
Bugfixes:

  - TestRun View: Click on charts not working -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/26)
  - Import: Import to latest test Run not working when One Test run option selected -> [View Issue](https://github.com/aquality-automation/aquality-tracking-ui/issues/29)

## 0.3.1 (2019-08-30)

Features:

  - Add ability to set Default Email Pattern
  - Add regex search to Results Searcher

Bugfixes:

  - Fix Fail Reason Search
