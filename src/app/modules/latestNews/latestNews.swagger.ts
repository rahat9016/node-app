/**
 * @swagger
 * /api/v1/latest-news:
 *   post:
 *     summary: Create a new latest news item
 *     description: >
 *       Allows authorized users to create a new latest news entry.  
 *       The news item must include a name and optionally can have active status.
 *     tags: [Latest News]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "New Event Announcement"
 *                 description: Title of the latest news
 *     responses:
 *       201:
 *         description: Latest news created successfully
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
 *                   example: Latest news created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "64c1f8e1b23a5a001f8d1234"
 *                     name:
 *                       type: string
 *                       example: "New Event Announcement"
 *                     createdAt:
 *                       type: string
 *                       example: "2025-11-05T05:30:00.000Z"
 *                     updatedAt:
 *                       type: string
 *                       example: "2025-11-05T05:30:00.000Z"
 *       400:
 *         description: Bad request — validation failed
 *       401:
 *         description: Unauthorized — missing or invalid access token
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/v1/latest-news/{id}:
 *   get:
 *     summary: Get a latest news item by ID
 *     description: >
 *       Returns detailed information about a specific latest news item using its **ID**.  
 *       Requires a valid access token.
 *     tags: [Latest News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "64c1f8e1b23a5a001f8d1234"
 *         description: The ID of the latest news item to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved latest news item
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
 *                   example: Latest news item fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "64c1f8e1b23a5a001f8d1234"
 *                     name:
 *                       type: string
 *                       example: "New Event Announcement"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       example: "2025-11-05T05:30:00.000Z"
 *                     updatedAt:
 *                       type: string
 *                       example: "2025-11-05T05:30:00.000Z"
 *       401:
 *         description: Unauthorized — missing or invalid access token
 *       404:
 *         description: Latest news item not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/latest-news-list:
 *   get:
 *     summary: Get all latest news (Admin only)
 *     description: >
 *       Returns a **paginated list** of latest news items.  
 *       Accessible only by **admin** users.  
 *       Use `page`, `limit`, and `search` query parameters for pagination and filtering.
 *     tags: [Latest News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: "Page number for pagination (default: 1)"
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
 *           example: "Event"
 *         description: "Search latest news by name"
 *     responses:
 *       200:
 *         description: Successfully retrieved paginated latest news list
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
 *                   example: Latest news list fetched successfully
 *                 meta:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                       example: 100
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
 *                         example: "64c1f8e1b23a5a001f8d1234"
 *                       name:
 *                         type: string
 *                         example: "New Event Announcement"
 *                       activeStatus:
 *                         type: boolean
 *                         example: true
 *                       createdAt:
 *                         type: string
 *                         example: "2025-11-05T05:30:00.000Z"
 *                       updatedAt:
 *                         type: string
 *                         example: "2025-11-05T05:30:00.000Z"
 *       401:
 *         description: Unauthorized — missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can access
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/v1/latest-news/{id}:
 *   patch:
 *     summary: Update a latest news item (Admin only)
 *     description: >
 *       Allows **admin users** to update a specific latest news item by ID.  
 *       Fields like `name` and `activeStatus` can be updated.
 *     tags: [Latest News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "64c1f8e1b23a5a001f8d1234"
 *         description: The ID of the latest news item to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Event Announcement"
 *                 description: The title of the latest news
 *     responses:
 *       200:
 *         description: Successfully updated latest news item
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
 *                   example: Latest news updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "64c1f8e1b23a5a001f8d1234"
 *                     name:
 *                       type: string
 *                       example: "Updated Event Announcement"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       example: "2025-11-05T05:30:00.000Z"
 *                     updatedAt:
 *                       type: string
 *                       example: "2025-11-05T06:00:00.000Z"
 *       400:
 *         description: Bad request — validation failed
 *       401:
 *         description: Unauthorized — missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can update
 *       404:
 *         description: Latest news item not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/latest-news/{id}:
 *   delete:
 *     summary: Delete a latest news item (Admin only)
 *     description: >
 *       Allows admin users to delete a specific latest news item by its **ID**.  
 *       Requires a valid access token.
 *     tags: [Latest News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "64c1f8e1b23a5a001f8d1234"
 *         description: The ID of the latest news item to delete
 *     responses:
 *       200:
 *         description: Successfully deleted latest news item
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
 *                   example: Latest news item deleted successfully
 *       401:
 *         description: Unauthorized — missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can delete
 *       404:
 *         description: Latest news item not found
 *       500:
 *         description: Internal server error
 */
