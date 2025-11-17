/**
 * @swagger
 * tags:
 *   name: News & Tag
 *   description: News tag management for admin users
 */

/**
 * @swagger
 * /api/v1/news-and-tag:
 *   post:
 *     summary: Create a new news tag
 *     description: Only admin users can create a news tag.
 *     tags: [News & Tag]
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
 *                 example: "Exams"
 *     responses:
 *       201:
 *         description: News tag created successfully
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
 *                   example: News tag created successfully
 *                 data:
 *                   $ref: '#/components/schemas/NewsTag'
 *       400:
 *         description: Bad request (validation failed)
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — Only admin users can access
 *       500:
 *         description: Internal server error
 *
 *   get:
 *     summary: Get all news tags
 *     description: Retrieve a paginated list of news tags. Set `pagination=false` to fetch all.
 *     tags: [News & Tag]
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
 *         name: pagination
 *         schema:
 *           type: boolean
 *           enum: [true, false]
 *           example: true
 *         description: Set to false to disable pagination and return all results
 *     responses:
 *       200:
 *         description: Successfully retrieved news tags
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
 *                   example: News tag list fetched successfully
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
 *                     $ref: '#/components/schemas/NewsTag'
 *       400:
 *         description: Invalid query parameters
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/v1/news-and-tag/{id}:
 *   get:
 *     summary: Get news tag by ID
 *     description: Retrieve details of a specific news tag.
 *     tags: [News & Tag]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the news tag
 *     responses:
 *       200:
 *         description: News tag details retrieved successfully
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
 *                   example: News tag fetched successfully
 *                 data:
 *                   $ref: '#/components/schemas/NewsTag'
 *       404:
 *         description: News tag not found
 *       500:
 *         description: Internal server error
 *
 *   patch:
 *     summary: Update news tag by ID
 *     description: Only admin users can update a news tag.
 *     tags: [News & Tag]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the news tag
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Tag Name"
 *     responses:
 *       200:
 *         description: News tag updated successfully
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
 *                   example: News tag updated successfully
 *                 data:
 *                   $ref: '#/components/schemas/NewsTag'
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — Only admin users can update
 *       404:
 *         description: News tag not found
 *       500:
 *         description: Internal server error
 *
 *   delete:
 *     summary: Delete news tag by ID
 *     description: Only admin users can delete a news tag.
 *     tags: [News & Tag]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the news tag
 *     responses:
 *       200:
 *         description: News tag deleted successfully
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
 *                   example: News tag deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — Only admin users can delete
 *       404:
 *         description: News tag not found
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     NewsTag:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "673168b5f5c3b7a90b3d1234"
 *         name:
 *           type: string
 *           example: "Exams"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-11-12T09:00:00Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-11-12T09:10:00Z"
 */
