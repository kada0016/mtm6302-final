# mtm6302-final

# README — Campus Lost & Found

## Project Name

Campus Lost & Found

## Project Description

Campus Lost & Found is a simple web application created for students to report and search for lost or found items on campus. Users can browse recent listings, search for items, filter by status or location, and create a new lost or found report.

The application is built using HTML, CSS, and Vanilla JavaScript.

## Main Features

* Browse lost and found item listings
* Search for items by name, description, location, or keyword
* Filter listings by Lost, Found, or Returned status
* Filter items by location
* Sort listings by newest or oldest
* Report a lost or found item
* Upload an image from the user's device
* View more details about an item
* Mark an item as returned
* Delete a listing
* Save listings using Local Storage

## Technologies Used

* HTML5
* CSS3
* Vanilla JavaScript
* Browser Local Storage

## How to Run the Project

1. Download or copy the complete project folder.
2. Make sure `index.html`, the `css` folder, the `js` folder, and the `images` folder are in the correct locations.
3. Open `index.html` in a web browser.
4. The Campus Lost & Found website should open.

## How to Use the Website

### Browse Items

The home page shows recent lost and found listings.

Users can use the search bar and filters to find a particular item.

### Report an Item

Click **Report an item** from the navigation or home page.

Choose whether the item is:

* Lost
* Found

Then enter:

* Item name
* Location
* Date
* Image, if available
* Description

Click **Publish listing** to add the item.

### Uploading Images

Users can choose an image directly from their computer or device.

The JavaScript resizes and compresses the selected image before saving it so that it can be stored in Local Storage.

### Item Details

Click **View details** on a listing to see more information about the item.

### Mark as Returned

If the lost or found item has been returned to its owner, click **Returned** or **Mark as returned**.

The item's status will then change to Returned.

### Delete an Item

Click **Delete** to remove an item from the listings.

The website asks for confirmation before deleting the item.

## Local Storage

This project uses browser Local Storage to save the listings.

This means that the data remains available when the page is refreshed, but it is stored only in the browser being used.

It does not use an online database.

## Image Storage

Uploaded images are converted and compressed using JavaScript before being saved in Local Storage.

Because Local Storage has limited space, very large images may not be accepted. Smaller images work better for this project.