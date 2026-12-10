# library-management-system

     This Is A Library Management API Backend For The Management Of Users And The Books

# Routes And The Endpoints

## /Users
GET : Get All The List Of Users In The System
PUSH : Create/Register A New User

## /Users/{id}
GET : Get A User By Their ID
PUT : Updating A User By Their ID
DELETE : Deleting A User By Their ID (Check If The User Still Has An Issued Book) && (Is There Any Fire/Penalty To Be Collected)

## /Users/Subscription-Details/{id}
GET : GET A User Subscription Details By Their ID
     >> Date Of Subscription
     >> Valid Till ?
     >> Fine If Any ?

## /Books
GET : GET All The Books In The System
POST : Add A New Book To The System

## /books/{id}
GET: Get a book by its ID
PUT: Update a book by its ID
DELETE: Delete a book by its ID

## /books/issued
GET: Get all the issued books

## /books/issued/withinFine
GET: Get All Issued Books With their fine amount

### Subscription Types
>> Basic (3 months)
>> Standard (6 months)
>> Premium (12 months)

>> If a user missed the renewal date, then user should be collected with $100
>> If a user misses his subscription, then user is expected to pay $100
>> If a user misses both renewal & subscription, then collected amount should be $200

## Comments
npm init
npm i express
npm i nodemon --save-dev

npm run dev --to start the appln

To Restore node_modules And package-lock.json --> npm i/ npm install