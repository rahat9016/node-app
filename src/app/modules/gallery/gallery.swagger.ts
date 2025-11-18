/**
 * @swagger
 * /api/v1/gallery:
 *   post:
 *     summary: Create a new Gallery
 *     description: |
 *       Allows an admin to create a new Gallery profile.  
 *       **Image upload is required.**
 *     tags: [Gallery]
 *     security:
 *       - bearerAuth: []   # Admin authentication required
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *               - title
 *               - description
 *               - category
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Gallery's profile image (required)
 *               title:
 *                 type: string
 *                 example: "Dr. John Doe"
 *                 description: Full name of the Gallery
 *               description:
 *                 type: string
 *                 example: "Professor"
 *                 description: Job title or position of the Gallery
 *               category:
 *                 type: array
 *                 items:
 *                   type: string
 *                   description: Category ObjectId
 *                 example: ["673168b5f5c3b7a90b3d1234", "673168b5f5c3b7a90b3d5678"]
 *     responses:
 *       201:
 *         description: Gallery created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Gallery created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710f5a4f4a1bcd0019f8c12"
 *                     image:
 *                       type: string
 *                       example: "https://example.com/uploads/Gallery.jpg"
 *                     title:
 *                       type: string
 *                       example: "Dr. John Doe"
 *                     description:
 *                       type: string
 *                       example: "Professor"
 *                     category:
 *                       type: string
 *                       example: "6710cdb312f45690017b4a93"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Bad Request — Missing or invalid required fields
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin can create Gallery
 *       500:
 *         description: Internal Server Error
 */



/**
 * @swagger
 * /api/v1/gallery/{id}:
 *   patch:
 *     summary: Update a Gallery's information
 *     description: |
 *       Allows an **admin** to update a Gallery's information.  
 *       All fields are optional.  
 *       Image upload is optional (if provided, must be multipart/form-data).
 *     tags: [Gallery]
 *     security:
 *       - bearerAuth: []   # Requires admin authentication
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "6710f5a4f4a1bcd0019f8c12"
 *         description: The ID of the Gallery to update
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: New profile image (optional)
 *               title:
 *                 type: string
 *                 example: "Dr. Jane Smith"
 *                 description: Updated name of the Gallery
 *               description:
 *                 type: string
 *                 example: "Senior Lecturer"
 *                 description: Updated description of the Gallery
 *               category:
 *                 type: array
 *                 items:
 *                   type: string
 *                   description: Category ObjectId
 *                 example: ["673168b5f5c3b7a90b3d1234", "673168b5f5c3b7a90b3d5678"]
 *     responses:
 *       200:
 *         description: Gallery updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Gallery updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710f5a4f4a1bcd0019f8c12"
 *                     image:
 *                       type: string
 *                       example: "https://example.com/uploads/Gallery_new.jpg"
 *                     title:
 *                       type: string
 *                       example: "Dr. Jane Smith"
 *                     position:
 *                       type: string
 *                       example: "Senior Lecturer"
 *                     dateOfJoining:
 *                       type: string
 *                       format: date-time
 *                       example: "2021-03-15T00:00:00.000Z"
 *                     email:
 *                       type: string
 *                       example: "jane.smith@example.com"
 *                     mobile:
 *                       type: string
 *                       example: "018XXXXXXXX"
 *                     category:
 *                       type: string
 *                       example: "6710cdb312f45690017b4a93"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-04T10:20:30.000Z"
 *       400:
 *         description: Bad Request — Invalid input or Gallery not found
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can update Gallerys
 *       404:
 *         description: Gallery not found
 *       500:
 *         description: Internal Server Error
 */


/**
 * @swagger
 * /api/v1/gallery:
 *   get:
 *     summary: Get all Gallery's (with populated category)
 *     tags: [Gallery]
 *     description: Retrieve a list of all Gallerys. Supports pagination, search, and category population.
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: "Page number (default: 1)"
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: "Number of items per page (default: 10)"
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: John
 *         description: "Search by Gallery name, email, or mobile number"
 *     responses:
 *       200:
 *         description: List of Gallery's with category details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Gallery's fetched successfully
 *                 meta:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                       example: 25
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "674c8d0a02e4a4f2aeb45d99"
 *                       name:
 *                         type: string
 *                         example: "John Doe"
 *                       position:
 *                         type: string
 *                         example: "Assistant Professor"
 *                       dateOfJoining:
 *                         type: string
 *                         format: date
 *                         example: "2023-09-01"
 *                       email:
 *                         type: string
 *                         example: "john.doe@example.com"
 *                       mobile:
 *                         type: string
 *                         example: "+8801712345678"
 *                       image:
 *                         type: string
 *                         example: "https://example.com/uploads/Gallery.jpg"
 *                       category:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: "674c8d0a02e4a4f2aeb45d22"
 *                           name:
 *                             type: string
 *                             example: "Computer Science"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-11-05T08:21:00.000Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-11-05T09:15:00.000Z"
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /api/v1/gallery-by-category:
 *   get:
 *     summary: Get Gallery's grouped by category
 *     tags: [Gallery]
 *     description: |
 *       Retrieve all category's with their respective Gallery's and Gallery count.  
 *       You can optionally filter the results using the query parameters below.
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: "John"
 *         description: Search Gallery's by name or email.
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           example: "6710cdb312f45690017b4a93"
 *         description: Filter by category ID.
 *       - in: query
 *         name: activeStatus
 *         schema:
 *           type: boolean
 *           example: true
 *         description: Filter by Gallery's active status.
 *     responses:
 *       200:
 *         description: Successfully retrieved category's with their Gallery's
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Gallery's fetched by category successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "6710cdb312f45690017b4a93"
 *                       name:
 *                         type: string
 *                         example: "Computer Science"
 *                       description:
 *                         type: string
 *                         example: "Computer Science category"
 *                       activeStatus:
 *                         type: boolean
 *                         example: true
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-01-01T00:00:00.000Z"
 *                       GalleryCount:
 *                         type: integer
 *                         example: 1
 *                       Gallerys:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             _id:
 *                               type: string
 *                               example: "6912deffa7a3b953c812c970"
 *                             name:
 *                               type: string
 *                               example: "Dr. John Doe"
 *                             email:
 *                               type: string
 *                               example: "john.doe@example.com"
 *                             mobile:
 *                               type: string
 *                               example: "017XXXXXXXX"
 *                             position:
 *                               type: string
 *                               example: "Professor"
 *                             dateOfJoining:
 *                               type: string
 *                               format: date
 *                               example: "2020-08-15T00:00:00.000Z"
 *                             image:
 *                               type: string
 *                               example: "image-1762844415065-648026522.png"
 *                             imageUrl:
 *                               type: string
 *                               example: "http://localhost:5000/uploads/image-1762844415065-648026522.png"
 *                             activeStatus:
 *                               type: boolean
 *                               example: true
 *       400:
 *         description: Invalid query parameters
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/gallery/{id}:
 *   delete:
 *     summary: Delete a Gallery by ID
 *     tags: [Gallery]
 *     security:
 *       - bearerAuth: []   # Requires authentication
 *     description: |
 *       Delete a Gallery by their unique ID.  
 *       Only accessible by **admin** users.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "6912deffa7a3b953c812c970"
 *         description: The unique ID of the Gallery to delete.
 *     responses:
 *       200:
 *         description: Gallery deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Gallery deleted successfully
 *       400:
 *         description: Invalid Gallery ID
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can delete Gallerys
 *       404:
 *         description: Gallery not found
 *       500:
 *         description: Server error
 */
