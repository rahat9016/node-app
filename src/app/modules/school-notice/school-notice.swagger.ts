/**
 * @swagger
 * tags:
 *   name: School Notice
 *   description: News tag management for admin users
 */
/**
 * @swagger
 * /api/v1/school-notice:
 *   post:
 *     summary: Create a school notice (upload a single file of any type)
 *     description: Upload one file (PDF, image, doc, zip, etc.). At least one file is required.
 *     tags:
 *       - School Notice
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Upload any file (PDF, image, doc, zip, etc.)
 *     responses:
 *       201:
 *         description: School notice created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     file:
 *                       type: string
 *                       example: 1735984758273-file.pdf
 *                     fileUrl:
 *                       type: string
 *                       example: http://localhost:5000/uploads/1735984758273-file.pdf
 *                     activeStatus:
 *                       type: boolean
 *       400:
 *         description: File is required
 */


/**
 * @swagger
 * /api/v1/school-notice:
 *   get:
 *     summary: Get all school notices
 *     tags: [School Notice]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Current page number (for pagination)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of results per page (for pagination)
 *       - in: query
 *         name: pagination
 *         schema:
 *           type: boolean
 *           default: true
 *         description: Set to false to get all results without pagination
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: notice_123.pdf
 *         description: Search by filename
 *     responses:
 *       200:
 *         description: School notices fetched successfully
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
 *                   example: School notices fetched successfully!
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "6761bcda21a7e3fff0a12345"
 *                       file:
 *                         type: string
 *                         example: "http://localhost:5000/uploads/notice_123.pdf"
 *                       activeStatus:
 *                         type: boolean
 *                         example: true
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                 meta:
 *                   type: object
 *                   nullable: true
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
 *                       nullable: true
 *                       example: null
 *                     next_page:
 *                       type: integer
 *                       example: 2
 *                     total_data:
 *                       type: integer
 *                       example: 45
 */

/**
 * @swagger
 * /api/v1/school-notice/{id}:
 *   delete:
 *     summary: Delete a school notice
 *     tags: [School Notice]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Notice ID
 *     responses:
 *       200:
 *         description: Notice deleted successfully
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
 *                   example: Notice deleted successfully
 *       404:
 *         description: Notice not found
 */


/**
 * @swagger
 * /api/v1/school-notice/download/{id}:
 *   get:
 *     summary: Download notice file (PDF or image)
 *     tags: [School Notice]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Notice ID
 *     responses:
 *       200:
 *         description: File download
 *         content:
 *           application/octet-stream:
 *             schema:
 *               type: string
 *               format: binary
 *       404:
 *         description: Notice or file not found
 *       500:
 *         description: Server error
 */
