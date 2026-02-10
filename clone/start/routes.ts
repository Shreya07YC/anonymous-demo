import router from '@adonisjs/core/services/router'
import UsersController from '#controllers/users_controller'
import PostsController from '#controllers/posts_controller'
import CommentsController from '#controllers/comments_controller'
import ReportsController from '#controllers/reports_controller'
import AbuseLogsController from '#controllers/abuse_logs_controller'

router.group(() => {
router.post('/register', [UsersController, 'register'])
router.post('/login', [UsersController, 'login'])
router.get('/users', [UsersController, 'index'])

}).prefix('/api')

router.group(() => {
  router.post('/posts', [PostsController, 'store'])
  router.get('/posts', [PostsController, 'index'])
  router.get('/posts/:id', [PostsController, 'show'])
  router.put('/posts/:id', [PostsController, 'update'])
  router.delete('/posts/:id', [PostsController, 'destroy'])

}).prefix('/api')


router.group(() => {
  router.post('/comments', [CommentsController, 'store'])
  router.get('/posts/:postId/comments', [CommentsController, 'index'])  
  router.put('/comments/:id', [CommentsController, 'update'])  
  router.delete('/comments/:id', [CommentsController, 'destroy'])
  router.get('/comments', [CommentsController, 'all']) 
}).prefix('/api')

router.group(() => {
  router.post('/reports', [ReportsController, 'store'])
  router.get('/reports', [ReportsController, 'index']) 
}).prefix('/api')

router.group(() => {
  router.post('/abuse/detect', [AbuseLogsController, 'detect'])
  router.get('/abuse/logs', [AbuseLogsController, 'index'])
}).prefix('/api')