
-------------------------------------------------------------------------------------------------------------
git remote -v    //to check linked remote address
git remove repo url       // check syntax
git remote add repo url  //correct
-------------------------------------------------------------------------------------------------------------



-------------------------------------------------------------------------------------------------------------
npx playwright test --project=firefox --headed
npx playwright test -g 'has title'
-------------------------------------------------------------------------------------------------------------


-------------------------------------------------------------------------------------------------------------
###########  Jenkins #####################
-------------------------------------------------------------------------------------------------------------

A Quick Tip on CI Best Practices

Running headed tests consumes more CPU and memory and usually slows down test execution. Unless your application specifically requires a headed browser (for example, testing WebGL, certain browser extensions, or specific media codecs), headless mode paired with Playwright's Trace Viewer (trace: 'on-first-retry') is generally faster and gives you full visual debugging snapshots without needing a display.
If you share your Jenkins agent OS (Linux, Windows, or Docker) and your pipeline type (Declarative Jenkinsfile or Freestyle), I can give you the exact configuration snippet to copy and paste.




each time dependencies will install to run there
----------------------------------------------
plugins
=======
nodeJS
allure
git server

Tools
=====
Nodejs--> add installer--> give name
Allure--> add installer--> give name 

select ok to save


homepage --> newitem--> project name--> freestyle project


environment
-----------
windows batch comd
------------------
tools-> nodejs installations
        allure installations 

call npm install                                    - node modules
call npx playwright install chromium                - playwright browser/ only install chromium
call npx playwright test  --project=chromium        - to run test

git rm -r allure-results
-------------------------
*************************************
i am asking this cmd delete the folder only in local i.e in working direct and then we add . and commit changes to push ?

No, you do not need to run git add . after git rm.
The command git rm -r allure-results actually does two things at once:
1. Deletes the folder from your computer (working directory).
2. Automatically stages the deletion (which is what git add normally does).

Why git add . isn't needed

• Regular delete (rm -rf): If you delete a folder using your computer's file explorer or a normal rm command, Git notices it's gone, and you have to run git add . to tell Git to record that deletion.
• Git delete (git rm): Because you used git in front of rm, Git deletes the folder and runs git add on that deletion for you behind the scenes.

What your workflow looks like

Since the change is already staged, your remaining steps are just:
1. git commit -m "Remove allure-results"
2. git push
(Note: Once you push this commit, the folder will also be deleted from your remote repository like GitHub or GitLab.)
Would you like to know how to keep the folder on your computer while still deleting it from GitHub, or did you already run the commit?
**************************************

git ignore add allure-results

H / 


admin1 /qatesting

jenkins
-------
user1 devaraj jenkins qatesting Update Center - Manage Jenkins - Jenkins

build periodically -> it will run in schelleded time
poll SCM -> it will run only when changes has done in github(push from local or directly in github) in the config time
-------------------------------------------------------------------------------------------------------------



*****************
<input tag
//input[contains(text(),'English')]

Fixing the typo from test() to text() makes the XPath syntactically valid, but it still won't find anything on a standard webpage.
Because <input> tags are self-closing (they don't have a closing </input> tag), they cannot hold inner text—so text() will always evaluate to empty on an <input>.
******************


flaky test 
----------
dynamically changing, network issue, ad block/overlapped , unstable environment.
first preferable resilent playwright inbuilt locators - getby.. then will go for CSS, XPATH.


-------------------------------------------------------------------------------------------------------------
                                ######### API postman #############
-------------------------------------------------------------------------------------------------------------
starting stage of APP development--> API
after full development --> UI ,  API 


endpoint
--------
url

payload  (post, put)
------
inputs like username, pwd, 

Authendication
--------------
we need to tell who we are   // access like ID card 


Status code
---------

GET, PUT 200, delete 204 no content
POST 201 created


put - update entire resources.
patch - update specific fields in a resource.

put VS patch difference 


400 - Bad Request
    "error": "invalid_json",
    "message": "The request body contains invalid JSON.",
    "details": "Expected ',' or '}' after property value in JSON at position 29",

401 - unathorized   wrong url,   ### need to tell who we are 
 "hint": "Send x-api-key for admin calls (/api/*) or Authorization: Bearer <token> for app-user calls (/app/*).",

404 not found



200 - ok success
201- created
204 - after deleted no content
404 - not found  / requested resource is not avaible in serevr . 



GITHUB 
-------
settings-> developer settings
PAT -> classic token -> generate new token classic(for general use) (2nd option) 
repo checkbox check
repoFull control of private repositories
repo:statusAccess commit status
repo_deploymentAccess deployment status
public_repoAccess public repositories
repo:inviteAccess repository invitations
security_eventsRead and write security events


checking communation via API client to server

token contains authencation like 
permissions like username, pwd 

list,create, uplate, delete

without token - 401 unauthorized
------------- 
with token with no proper access to that area/file - 403 forbidden
--------------------------------------------------

401 vs 403
---------
Authentication is required
server doesnt know who you are bcoz you havnt logged in or provided valid credentials

Access is denied
server know who you are, but you dont have access to resources


Authendication VS authorization
------------------------------

401- Unauthorized
{
    "message": "Requires authentication",
    "documentation_url": "https://docs.github.com/rest",
    "status": "401"
}

403- Forbidden
{
    "message": "Resource not accessible by personal access token",
    "documentation_url": "https://docs.github.com/rest/repos/repos#create-a-repository-for-the-authenticated-user",
    "status": "403"
}

 "message": "Must have admin rights to Repository.",
    "documentation_url": "https://docs.github.com/rest/repos/repos#delete-a-repository",
    "status": "403"

404
---
requested resource not found 

The HTTP 404 Not Found client error response status code indicates that the server cannot find the requested resource. Links that lead to a 404 page are often called broken or dead links and can be subject to link rot.

A 404 status code only indicates that the resource is missing without indicating if this is temporary or permanent. If a resource is permanently removed, servers should send the 410 Gone status instead.    

400 bad request 
--------------
mistake from client / client side error
body error -> json format syntax, 

422
Unprocessable Entity
-------------------
"message": "Repository creation failed.",
    "errors": [
        {
            "resource": "Repository",
            "code": "custom",
            "field": "name",
            "message": "name already exists on this account"

  
204- no content
---------------
after repo is deleted




variable   C
--------
local variable -colloection level -> token save
resuse

Envionment variable  E
------------------
name - value 


Test Runner - run in loop , scheduled run
----------------------------------------
RUN entire collection
--------------------
variables
run- functiomal, scheduling 


api chaining 
------------ 

input passing for next request




innerTExt va textcontents
==========================


const items = page.locator('li');

// 1. Mimics what the user visually sees
const innerTexts = await items.allInnerTexts();
console.log(innerTexts); 
// Output: ['APPLE', 'Cherry'] (Hidden item skipped, uppercase applied, whitespace trimmed)

// 2. Reads raw text from the HTML nodes
const textContents = await items.allTextContents();
console.log(textContents); 
// Output: ['Apple', 'Hidden Banana', '  Cherry  '] (Includes hidden item, raw casing/spacing)

normalise-space()= ''

this xpath will combine all texts in the node/element and remove leading/trailing space to give clean text.


//button[normalize-space() = 'Submit Form']



screen freeze debuuger:
=====================
Network tab - console: 
setTimeout(() => { debugger; }, 5000);


Automation Coding guidelines
===========================

reduce loop usage 
resuable 
less variable 
variable name meaningful
memory used - less   variable, loop
variable- productPrice - camel case


1) No of lines : minimum
2) No of Variable decalaration: min
3) No of iteartion : min
4) memory used : min                    // when loop and variable are less
5) Run time /Execution time: min        // when loop and variable are less
6) Variable name: meaningful & amel Notation --> productPrice

Automation Coding
=================

Shift + alt + F   alignment 

Function, return 

product name, 
min price

function chaining 
=====================

f o/p to another function i/p 


