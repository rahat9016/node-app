/**
 * @swagger
 * tags:
 *   name: Media
 *   description: Media upload and management by section type
 */

/**
 * @swagger
 * /api/v1/media-section:
 *   post:
 *     summary: Upload a new media file
 *     description: Upload a media image with its section type using multipart/form-data.
 *     tags: [Media]
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - media
 *               - sectionType
 *             properties:
 *               media:
 *                 type: string
 *                 format: binary
 *                 description: The media image file to upload
 *               sectionType:
 *                 type: string
 *                 enum: ['HERO', 'LEAFLET', 'SICK_ROOM', 'LIBRARY_ROOM']
 *                 default: 'LEAFLET'
 *                 example: 'HERO'
 *                 description: The section where this media belongs
 *     responses:
 *       201:
 *         description: Media uploaded successfully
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
 *                   example: Media uploaded successfully!
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "673168b5f5c3b7a90b3d1234"
 *                     media:
 *                       type: string
 *                       example: "media-hero-2025.jpg"
 *                     mediaUrl:
 *                       type: string
 *                       example: "http://localhost:5000/uploads/media-hero-2025.jpg"
 *                     sectionType:
 *                       type: string
 *                       enum: ['HERO', 'LEAFLET', 'SICK_ROOM', 'LIBRARY_ROOM']
 *                       example: "HERO"
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T09:00:00Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T09:10:00Z"
 *       400:
 *         description: Invalid file or bad request
 *       500:
 *         description: Server error
 *
 *   get:
 *     summary: Get all media (with pagination, sectionType filter, and toggle)
 *     description: |
 *       Retrieve a list of media with flexible query options.
 *       <br><br>
 *       **Examples:**
 *       | Case | Query | Description |
 *       |------|--------|-------------|
 *       | Get paginated data | `/api/v1/media-section?page=1&limit=10` | Returns 10 results per page |
 *       | Get all data (no pagination) | `/api/v1/media-section?pagination=false` | Returns all media |
 *       | Filter by section type | `/api/v1/media-section?sectionType=HERO` | Returns media under the HERO section |
 *       | Combine filters | `/api/v1/media-section?sectionType=LEAFLET&page=1&limit=5` | Paginated + filtered results |
 *     tags: [Media]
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
 *         description: "Set to false to disable pagination and return all results"
 *       - in: query
 *         name: sectionType
 *         schema:
 *           type: string
 *           enum: ['HERO', 'LEAFLET', 'SICK_ROOM', 'LIBRARY_ROOM']
 *           example: 'LEAFLET'
 *         description: "Filter media by section type (optional)"
 *     responses:
 *       200:
 *         description: Successfully retrieved media list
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
 *                   example: Media list fetched successfully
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
 *                         example: "67315593b9a53f97e7c8ab45"
 *                       media:
 *                         type: string
 *                         example: "media-1731423000000.jpg"
 *                       size:
 *                         type: integer
 *                         example: 245678
 *                         description: "File size in bytes"
 *                       mimetype:
 *                         type: string
 *                         example: "image/jpeg"
 *                       sectionType:
 *                         type: string
 *                         enum: ['HERO', 'LEAFLET', 'SICK_ROOM', 'LIBRARY_ROOM']
 *                         example: "HERO"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-05T09:30:00Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-05T10:00:00Z"
 *       400:
 *         description: Invalid query parameters
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/v1/media-section/{id}:
 *   get:
 *     summary: Get media details by ID
 *     tags: [Media]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Media ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Successfully retrieved media details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Media'
 *       404:
 *         description: Media not found
 *       500:
 *         description: Server error
 *
 *   delete:
 *     summary: Delete a media by ID
 *     tags: [Media]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Media ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Media deleted successfully
 *       404:
 *         description: Media not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Media:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "672f5cd00a4b9b3a9b4e4d31"
 *         media:
 *           type: string
 *           example: "media-1730832000000.jpg"
 *         mediaUrl:
 *           type: string
 *           example: "https://example.com/uploads/media-1730832000000.jpg"
 *         sectionType:
 *           type: string
 *           enum: ['HERO', 'LEAFLET', 'SICK_ROOM', 'LIBRARY_ROOM']
 *           example: "LEAFLET"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-11-05T10:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-11-05T10:10:00.000Z"
 */
