/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication APIs
 */

/**
 * @swagger
 * /api/v1/auth/signup:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *               - contact
 *               - password
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: John
 *               lastName:
 *                 type: string
 *                 example: Doe
 *               contact:
 *                 type: string
 *                 example: 017XXXXXXXX
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Pass@123
 *     responses:
 *       201:
 *         description: User created successfully
 */

/**
 * @swagger
 * /api/v1/auth/signing:
 *   post:
 *     tags: [Auth]
 *     summary: User login (sign in)
 *     description: Authenticates a user and returns access and refresh tokens.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Pass@123
 *     responses:
 *       200:
 *         description: Successful login
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                   description: JWT access token
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 refreshToken:
 *                   type: string
 *                   description: JWT refresh token
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 user:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: 6909a1a0c6ba7e5f5bc33939
 *                     fullName:
 *                       type: string
 *                       example: John Doe
 *                     email:
 *                       type: string
 *                       example: john@example.com
 *                     contact:
 *                       type: string
 *                       example: 01638627290
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     role:
 *                       type: string
 *                       example: admin
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: 2025-11-04T06:48:00.625Z
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: 2025-11-04T06:48:00.625Z
 *       400:
 *         description: Invalid credentials or bad request
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/v1/auth/refresh-token:
 *   post:
 *     tags: [Auth]
 *     summary: Refresh access token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *     responses:
 *       200:
 *         description: Token refreshed successfully
 */


/**
 * @swagger
 * /api/v1/auth/user-list:
 *   get:
 *     summary: Get all users (Admin only)
 *     description: >
 *       Returns a **paginated and searchable** list of users.  
 *       Accessible only by **admin** users.  
 *       Use `page`, `limit`, and `search` query parameters for pagination and filtering.
 *     tags: [Auth]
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
 *           example: "john"
 *         description: "Search users by name, email, or contact number"
 *     responses:
 *       200:
 *         description: Successfully retrieved paginated user list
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
 *                   example: User list fetched successfully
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
 *                         example: "6909a1a0c6ba7e5f5bc33939"
 *                       firstName:
 *                         type: string
 *                         example: "John"
 *                       lastName:
 *                         type: string
 *                         example: "Doe"
 *                       email:
 *                         type: string
 *                         example: "john@example.com"
 *                       profile:
 *                         type: string
 *                         example: "https://example.com/profile.jpg"
 *                       contact:
 *                         type: string
 *                         example: "01638627290"
 *                       role:
 *                         type: string
 *                         example: "admin"
 *                       active:
 *                         type: boolean
 *                         example: true
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can access
 */

/**
 * @swagger
 * /api/v1/auth/user/{id}:
 *   get:
 *     summary: Get a user by ID (Authorized users only)
 *     description: >
 *       Returns detailed information about a specific user.  
 *       Requires a valid **access token**.  
 *       - A user can view **their own profile**.  
 *       - Admins can view **any user's** details.
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "6909c21d37270e907ff24641"
 *         description: The ID of the user to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved user details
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
 *                   example: User profile fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6909c21d37270e907ff24641"
 *                     firstName:
 *                       type: string
 *                       example: "John"
 *                     lastName:
 *                       type: string
 *                       example: "Doe"
 *                     email:
 *                       type: string
 *                       example: "john19@example.com"
 *                     contact:
 *                       type: string
 *                       example: "017XXXXXXXX"
 *                     role:
 *                       type: string
 *                       example: "user"
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — You are not allowed to access this user's information
 *       404:
 *         description: User not found
 */
