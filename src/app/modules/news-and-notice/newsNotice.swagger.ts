/**
 * @swagger
 * /api/v1/news-and-notice:
 *   post:
 *     summary: Create a news or notice
 *     description: Only admin users can create news or notices. Supports multiple tags assignment.
 *     tags: [News & Notice]
 *     security:
 *       - bearerAuth: []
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
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: News or notice image
 *               title:
 *                 type: string
 *                 example: "University Exam Schedule Published"
 *               description:
 *                 type: string
 *                 example: "The university has published the mid-term exam schedule for 2025."
 *               newsTags:
 *                 type: array
 *                 items:
 *                   type: string
 *                   description: NewsTag ObjectId
 *                 example: ["673168b5f5c3b7a90b3d1234", "673168b5f5c3b7a90b3d5678"]
 *     responses:
 *       201:
 *         description: News or notice created successfully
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
 *                   example: News or notice created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "673168b5f5c3b7a90b3d5678"
 *                     image:
 *                       type: string
 *                       example: "news-20251112.jpg"
 *                     title:
 *                       type: string
 *                       example: "University Exam Schedule Published"
 *                     description:
 *                       type: string
 *                       example: "The university has published the mid-term exam schedule for 2025."
 *                     newsTags:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["673168b5f5c3b7a90b3d1234", "673168b5f5c3b7a90b3d5678"]
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T09:00:00Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T09:10:00Z"
 *       400:
 *         description: Bad request (validation failed)
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — Only admin users can access
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/news-and-notice:
 *   get:
 *     summary: Get list of news and notices
 *     description: |
 *       Returns a paginated list of news and notice items. Supports search and active status filtering.
 *       - `search` will match against title and description (case insensitive).
 *       - `activeStatus` allows filtering by active/inactive items.
 *       - Pagination will work only if limit > 0.
 *
 *     tags: [News & Notice]
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           example: 1
 *         description: 'Page number for pagination (default: 1)'
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           example: 10
 *         description: 'Number of items per page (default: 10)'
 *
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *           example: "admission"
 *         description: Search keyword (matches title & description)
 *
 *       - in: query
 *         name: activeStatus
 *         required: false
 *         schema:
 *           type: boolean
 *           example: true
 *         description: Filter based on active status (true or false)
 *
 *     responses:
 *       200:
 *         description: News and notice list fetched successfully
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
 *                   example: News notices fetched successfully!
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 6732bc4f6b7ed123456a78ef
 *                       title:
 *                         type: string
 *                         example: "New Class Routine Published"
 *                       description:
 *                         type: string
 *                         example: "The updated class routine for 2025 has been released."
 *                       image:
 *                         type: string
 *                         example: "https://yourdomain.com/uploads/news1.jpg"
 *                       activeStatus:
 *                         type: boolean
 *                         example: true
 *                       newsTags:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             _id:
 *                               type: string
 *                               example: "67123456abc78900de123456"
 *                             name:
 *                               type: string
 *                               example: "Campus Update"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-17T10:30:00.000Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-17T10:35:00.000Z"
 *                 meta:
 *                   type: object
 *                   properties:
 *                     current_page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                     total_page:
 *                       type: integer
 *                       example: 5
 *                     previous_page:
 *                       type: integer
 *                       example: null
 *                     next_page:
 *                       type: integer
 *                       example: 2
 *                     total_data:
 *                       type: integer
 *                       example: 42
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/news-and-notice/{id}:
 *   delete:
 *     summary: Delete a news or notice by ID
 *     description: Remove a specific news or notice item from the system. Only accessible by admin users.
 *     tags: [News & Notice]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique MongoDB ObjectId of the news/notice
 *         example: "6750f6a5413de9c67d884f92"
 *     responses:
 *       200:
 *         description: News/Notice deleted successfully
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
 *                   example: "News/Notice deleted successfully"
 *       404:
 *         description: News/Notice not found
 *       401:
 *         description: Unauthorized access
 *       403:
 *         description: Admin role required
 *       500:
 *         description: Internal server error
 */



/**
 * @swagger
 * /api/v1/news-and-notice/{id}:
 *   get:
 *     summary: Get a single news or notice by ID
 *     description: Retrieve a specific news or notice item using its unique identifier.
 *     tags: [News & Notice]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique MongoDB ObjectId of the news or notice
 *         example: "6750f6a5413de9c67d884f92"
 *     responses:
 *       200:
 *         description: Successfully retrieved news/notice details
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
 *                   example: "News/Notice retrieved successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6750f6a5413de9c67d884f92"
 *                     title:
 *                       type: string
 *                       example: "New Campus Library Opening"
 *                     description:
 *                       type: string
 *                       example: "We are excited to announce the official opening of the new digital library on campus."
 *                     imageUrl:
 *                       type: string
 *                       example: "https://school.com/uploads/news-1731423005000.jpg"
 *                     newsTags:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: "674ff774963bc4e2acc91a11"
 *                           name:
 *                             type: string
 *                             example: "Event"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T10:00:00Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T10:10:00Z"
 *       404:
 *         description: News/Notice not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/news-and-notice/{id}:
 *   patch:
 *     summary: Update a news or notice by ID
 *     description: Update the details of a news or notice, including optional image and news tags.  
 *       Only provide the fields you want to update.  
 *       Image is uploaded using multipart/form-data.
 *     tags: [News & Notice]
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the news or notice
 *         example: "6750f6a5413de9c67d884f92"
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Optional new image file to replace existing one
 *               title:
 *                 type: string
 *                 example: "Updated Campus Library Opening"
 *                 description: Optional title of the news/notice
 *               description:
 *                 type: string
 *                 example: "Updated description of the library opening."
 *                 description: Optional description of the news/notice
 *               newsTags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Array of NewsTag IDs to associate with this news/notice
 *                 example: ["674ff774963bc4e2acc91a11", "674ff774963bc4e2acc91a12"]
 *     responses:
 *       200:
 *         description: News/Notice updated successfully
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
 *                   example: "News notice updated successfully!"
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6750f6a5413de9c67d884f92"
 *                     title:
 *                       type: string
 *                       example: "Updated Campus Library Opening"
 *                     description:
 *                       type: string
 *                       example: "Updated description of the library opening."
 *                     imageUrl:
 *                       type: string
 *                       example: "http://localhost:5000/uploads/news-1731423005000.jpg"
 *                     newsTags:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: "674ff774963bc4e2acc91a11"
 *                           name:
 *                             type: string
 *                             example: "Event"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T10:00:00Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T10:10:00Z"
 *       400:
 *         description: Bad request (validation failed or some newsTags not found)
 *       404:
 *         description: News/Notice not found
 *       500:
 *         description: Internal server error
 */
