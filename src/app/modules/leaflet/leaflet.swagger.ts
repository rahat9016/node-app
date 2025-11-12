/**
 * @swagger
 * tags:
 *   name: Leaflet
 *   description: Leaflet upload and management
 */

/**
 * @swagger
 * /api/v1/leaflet:
 *   post:
 *     summary: Upload a new leaflet file
 *     description: Upload a leaflet file using multipart/form-data.
 *     tags: [Leaflet]
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - leaflet
 *             properties:
 *               leaflet:
 *                 type: string
 *                 format: binary
 *                 description: The leaflet file to upload
 *     responses:
 *       201:
 *         description: Leaflet uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Leaflet'
 *       400:
 *         description: Invalid file or bad request
 *       500:
 *         description: Server error
 *
 *   get:
 *     summary: Get all leaflets (paginated)
 *     description: Retrieve a paginated list of all uploaded leaflets. No search filter is applied.
 *     tags: [Leaflet]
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
 *     responses:
 *       200:
 *         description: Successfully retrieved paginated leaflet list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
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
 *                     $ref: '#/components/schemas/Leaflet'
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/leaflet/{id}:
 *   get:
 *     summary: Get leaflet details by ID
 *     tags: [Leaflet]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Leaflet ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Successfully retrieved leaflet details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Leaflet'
 *       404:
 *         description: Leaflet not found
 *       500:
 *         description: Server error
 *
 *   delete:
 *     summary: Delete a leaflet by ID
 *     tags: [Leaflet]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Leaflet ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Leaflet deleted successfully
 *       404:
 *         description: Leaflet not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Leaflet:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "672f5cd00a4b9b3a9b4e4d31"
 *         leaflet:
 *           type: string
 *           example: "leaflet-1730832000000.pdf"
 *         leafletUrl:
 *           type: string
 *           example: "https://example.com/uploads/leaflet-1730832000000.pdf"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-11-05T10:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-11-05T10:10:00.000Z"
 */
