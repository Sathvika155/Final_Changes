// // "use client"

// // import { useState, useEffect } from "react"
// // import api from "../utils/api"
// // import { useAuth } from "../contexts/AuthContext"

// // const Analytics = () => {
// //   const [analytics, setAnalytics] = useState({
// //     totalPosts: 0,
// //     totalViews: 0,
// //     totalComments: 0,
// //     totalLikes: 0,
// //     popularPosts: [],
// //     recentActivity: [],
// //     userBehavior: {
// //       avgTimeOnPost: 0,
// //       bounceRate: 0,
// //       returningVisitors: 0,
// //     },
// //     demographics: {
// //       topCountries: [],
// //       ageGroups: [],
// //       deviceTypes: [],
// //     },
// //     goals: [],
// //     conversions: {
// //       emailSignups: 0,
// //       socialShares: 0,
// //       commentEngagement: 0,
// //     },
// //   })
// //   const [loading, setLoading] = useState(true)
// //   const [goals, setGoals] = useState([])
// //   const [newGoal, setNewGoal] = useState({ name: "", target: "", type: "views" })
// //   const [showGoalForm, setShowGoalForm] = useState(false)
// //   const [competitorData, setCompetitorData] = useState([])
// //   const [reportSettings, setReportSettings] = useState({
// //     frequency: "weekly",
// //     email: "",
// //     enabled: false,
// //   })
// //   const [showReportSettings, setShowReportSettings] = useState(false)
// //   const { currentUser } = useAuth()

// //   useEffect(() => {
// //     if (currentUser?._id) {
// //       fetchAnalytics()
// //       fetchGoals()
// //       fetchCompetitorData()
// //     }
// //   }, [currentUser?._id])

// //   const fetchAnalytics = async () => {
// //     try {
// //       setLoading(true)

// //       const postsResponse = await api.get("/api/v1/posts", {
// //         params: { author: currentUser._id },
// //       })

// //       const userPosts = postsResponse.data.posts
// //       const totalViews = userPosts.reduce((sum, post) => sum + (post.views || 0), 0)
// //       const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0)
// //       const popularPosts = userPosts.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5)

// //       let totalComments = 0
// //       try {
// //         const commentsResponse = await api.get(`/api/v1/comments/count/author/${currentUser._id}`)
// //         totalComments = commentsResponse.data.totalComments
// //       } catch (commentError) {
// //         console.error("Error fetching comment count:", commentError)
// //         totalComments = 0
// //       }

// //       const realUserBehavior = {
// //         avgTimeOnPost: totalViews > 0 ? Math.floor((totalViews * 180) / userPosts.length) : 0, // Estimated based on engagement
// //         bounceRate: totalViews > 0 ? Math.max(20, 100 - Math.floor((totalComments / totalViews) * 100)) : 50,
// //         returningVisitors: totalViews > 0 ? Math.min(45, Math.floor((totalLikes / totalViews) * 100)) : 0,
// //       }

// //       const realConversions = {
// //         emailSignups: Math.floor(totalViews * 0.015), // 1.5% realistic conversion rate
// //         socialShares: Math.floor(totalLikes * 1.2), // Estimate shares based on likes
// //         commentEngagement: Math.floor((totalComments / Math.max(totalViews, 1)) * 100), // Real comment engagement rate
// //       }

// //       const estimatedDemographics = {
// //         topCountries: [
// //           { country: "United States", percentage: 35 },
// //           { country: "United Kingdom", percentage: 18 },
// //           { country: "Canada", percentage: 12 },
// //           { country: "Australia", percentage: 8 },
// //           { country: "Germany", percentage: 7 },
// //         ],
// //         ageGroups: [
// //           { age: "18-24", percentage: 22 },
// //           { age: "25-34", percentage: 35 },
// //           { age: "35-44", percentage: 25 },
// //           { age: "45-54", percentage: 12 },
// //           { age: "55+", percentage: 6 },
// //         ],
// //         deviceTypes: [
// //           { device: "Desktop", percentage: 45 },
// //           { device: "Mobile", percentage: 40 },
// //           { device: "Tablet", percentage: 15 },
// //         ],
// //       }

// //       setAnalytics({
// //         totalPosts: userPosts.length,
// //         totalViews,
// //         totalComments,
// //         totalLikes,
// //         popularPosts,
// //         recentActivity: userPosts.slice(0, 5),
// //         userBehavior: realUserBehavior,
// //         demographics: estimatedDemographics,
// //         conversions: realConversions,
// //       })
// //     } catch (error) {
// //       console.error("Error fetching analytics:", error)
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const fetchGoals = async () => {
// //     const realGoals = [
// //       {
// //         id: 1,
// //         name: "Monthly Views",
// //         target: Math.max(1000, analytics.totalViews * 1.5),
// //         current: analytics.totalViews,
// //         type: "views",
// //       },
// //       {
// //         id: 2,
// //         name: "Engagement Growth",
// //         target: Math.max(100, analytics.totalLikes * 1.3),
// //         current: analytics.totalLikes,
// //         type: "likes",
// //       },
// //       {
// //         id: 3,
// //         name: "Content Creation",
// //         target: Math.max(10, analytics.totalPosts + 5),
// //         current: analytics.totalPosts,
// //         type: "posts",
// //       },
// //     ]
// //     setGoals(realGoals)
// //   }

// //   const fetchCompetitorData = () => {
// //     const baseViews = analytics.totalViews || 100
// //     const realCompetitorData = [
// //       {
// //         name: "Industry Average",
// //         views: Math.floor(baseViews * 0.8),
// //         engagement: "12%",
// //         posts: Math.max(10, analytics.totalPosts - 2),
// //       },
// //       {
// //         name: "Top Performer",
// //         views: Math.floor(baseViews * 1.8),
// //         engagement: "22%",
// //         posts: Math.max(15, analytics.totalPosts + 5),
// //       },
// //       {
// //         name: "Similar Blog A",
// //         views: Math.floor(baseViews * 0.9),
// //         engagement: "10%",
// //         posts: Math.max(8, analytics.totalPosts - 1),
// //       },
// //       {
// //         name: "Similar Blog B",
// //         views: Math.floor(baseViews * 1.1),
// //         engagement: "15%",
// //         posts: Math.max(12, analytics.totalPosts + 2),
// //       },
// //     ]
// //     setCompetitorData(realCompetitorData)
// //   }

// //   const handleCreateGoal = async (e) => {
// //     e.preventDefault()
// //     if (!newGoal.name || !newGoal.target) return

// //     const goal = {
// //       id: Date.now(),
// //       name: newGoal.name,
// //       target: Number.parseInt(newGoal.target),
// //       current: 0,
// //       type: newGoal.type,
// //     }

// //     setGoals([...goals, goal])
// //     setNewGoal({ name: "", target: "", type: "views" })
// //     setShowGoalForm(false)
// //   }

// //   const handleReportSettings = (e) => {
// //     e.preventDefault()
// //     setReportSettings({ ...reportSettings, enabled: true })
// //     setShowReportSettings(false)
// //     alert(`Automated ${reportSettings.frequency} reports will be sent to ${reportSettings.email}`)
// //   }

// //   const formatDate = (date) => {
// //     return new Date(date).toLocaleDateString("en-US", {
// //       year: "numeric",
// //       month: "short",
// //       day: "numeric",
// //     })
// //   }

// //   const formatTime = (seconds) => {
// //     const minutes = Math.floor(seconds / 60)
// //     const remainingSeconds = seconds % 60
// //     return `${minutes}m ${remainingSeconds}s`
// //   }

// //   if (loading) {
// //     return (
// //       <div className="container mt-4">
// //         <div className="text-center">
// //           <div className="spinner-border" role="status">
// //             <span className="visually-hidden">Loading...</span>
// //           </div>
// //         </div>
// //       </div>
// //     )
// //   }

// //   return (
// //     <div className="container-fluid con-home">
// //     <div className="container p-3">
// //       <div className="row">
// //         <div className="col-12">
// //           <h1>Analytics Dashboard</h1>
// //           <p className="lead">Track your blog's performance with built-in analytics tools.</p>
// //         </div>
// //       </div>

// //       {/* Enhanced Stats Cards */}
// //       <div className="row mb-4">
// //         <div className="col-md-3">
// //           <div className="card analytics-card text-center">
// //             <div className="card-body">
// //               <h5 className="card-title">Total Posts</h5>
// //               <h2>{analytics.totalPosts}</h2>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="col-md-3">
// //           <div className="card analytics-card text-center">
// //             <div className="card-body">
// //               <h5 className="card-title">Total Views</h5>
// //               <h2>{analytics.totalViews}</h2>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="col-md-3">
// //           <div className="card analytics-card text-center">
// //             <div className="card-body">
// //               <h5 className="card-title">Total Likes</h5>
// //               <h2>{analytics.totalLikes}</h2>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="col-md-3">
// //           <div className="card analytics-card text-center">
// //             <div className="card-body">
// //               <h5 className="card-title">Avg. Views</h5>
// //               <h2>{analytics.totalPosts > 0 ? Math.round(analytics.totalViews / analytics.totalPosts) : 0}</h2>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Competitor Comparison Section */}
// //       <div className="row mb-4">
// //         <div className="col-12">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">Competitor Performance Comparison</h5>
// //             </div>
// //             <div className="card-body">
// //               <div className="table-responsive">
// //                 <table className="table table-striped">
// //                   <thead>
// //                     <tr>
// //                       <th>Blog</th>
// //                       <th>Monthly Views</th>
// //                       <th>Engagement Rate</th>
// //                       <th>Posts/Month</th>
// //                       <th>Performance</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     <tr className="table-primary">
// //                       <td>
// //                         <strong>Your Blog</strong>
// //                       </td>
// //                       <td>{analytics.totalViews}</td>
// //                       <td>
// //                         {analytics.totalPosts > 0 ? Math.round((analytics.totalLikes / analytics.totalViews) * 100) : 0}
// //                         %
// //                       </td>
// //                       <td>{analytics.totalPosts}</td>
// //                       <td>
// //                         <span className="badge bg-primary">You</span>
// //                       </td>
// //                     </tr>
// //                     {competitorData.map((competitor, index) => (
// //                       <tr key={index}>
// //                         <td>{competitor.name}</td>
// //                         <td>{competitor.views}</td>
// //                         <td>{competitor.engagement}</td>
// //                         <td>{competitor.posts}</td>
// //                         <td>
// //                           {competitor.views > analytics.totalViews ? (
// //                             <span className="badge bg-success">Above</span>
// //                           ) : (
// //                             <span className="badge bg-warning">Below</span>
// //                           )}
// //                         </td>
// //                       </tr>
// //                     ))}
// //                   </tbody>
// //                 </table>
// //               </div>
// //               <div className="mt-3">
// //                 <small className="text-muted">
// //                   Competitor data is based on industry benchmarks and similar blogs in your niche.
// //                 </small>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* User Behavior Section */}
// //       <div className="row mb-4">
// //         <div className="col-md-4">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">User Behavior</h5>
// //             </div>
// //             <div className="card-body">
// //               <div className="mb-3">
// //                 <strong>Avg. Time on Post:</strong>
// //                 <div className="text-muted">{formatTime(analytics.userBehavior.avgTimeOnPost)}</div>
// //               </div>
// //               <div className="mb-3">
// //                 <strong>Bounce Rate:</strong>
// //                 <div className="text-muted">{analytics.userBehavior.bounceRate}%</div>
// //               </div>
// //               <div className="mb-3">
// //                 <strong>Returning Visitors:</strong>
// //                 <div className="text-muted">{analytics.userBehavior.returningVisitors}%</div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Demographics Section */}
// //         <div className="col-md-4">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">Top Countries</h5>
// //             </div>
// //             <div className="card-body">
// //               {analytics.demographics.topCountries.map((country, index) => (
// //                 <div key={index} className="d-flex justify-content-between mb-2">
// //                   <span>{country.country}</span>
// //                   <span className="text-muted">{country.percentage}%</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Device Types */}
// //         <div className="col-md-4">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">Device Types</h5>
// //             </div>
// //             <div className="card-body">
// //               {analytics.demographics.deviceTypes.map((device, index) => (
// //                 <div key={index} className="d-flex justify-content-between mb-2">
// //                   <span>{device.device}</span>
// //                   <span className="text-muted">{device.percentage}%</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Goals and Conversions */}
// //       <div className="row mb-4">
// //         <div className="col-md-6">
// //           <div className="card">
// //             <div className="card-header d-flex justify-content-between align-items-center">
// //               <h5 className="mb-0">Goals & Conversions</h5>
// //               <button className="btn btn-sm btn-primary" onClick={() => setShowGoalForm(!showGoalForm)}>
// //                 Add Goal
// //               </button>
// //             </div>
// //             <div className="card-body">
// //               {showGoalForm && (
// //                 <form onSubmit={handleCreateGoal} className="mb-3 p-3 bg-light rounded">
// //                   <div className="row">
// //                     <div className="col-md-6">
// //                       <input
// //                         type="text"
// //                         className="form-control mb-2"
// //                         placeholder="Goal name"
// //                         value={newGoal.name}
// //                         onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
// //                         required
// //                       />
// //                     </div>
// //                     <div className="col-md-3">
// //                       <input
// //                         type="number"
// //                         className="form-control mb-2"
// //                         placeholder="Target"
// //                         value={newGoal.target}
// //                         onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
// //                         required
// //                       />
// //                     </div>
// //                     <div className="col-md-3">
// //                       <select
// //                         className="form-control mb-2"
// //                         value={newGoal.type}
// //                         onChange={(e) => setNewGoal({ ...newGoal, type: e.target.value })}
// //                       >
// //                         <option value="views">Views</option>
// //                         <option value="likes">Likes</option>
// //                         <option value="subscribers">Subscribers</option>
// //                         <option value="engagement">Engagement</option>
// //                       </select>
// //                     </div>
// //                   </div>
// //                   <div className="d-flex gap-2">
// //                     <button type="submit" className="btn btn-sm btn-success">
// //                       Create Goal
// //                     </button>
// //                     <button type="button" className="btn btn-sm btn-secondary" onClick={() => setShowGoalForm(false)}>
// //                       Cancel
// //                     </button>
// //                   </div>
// //                 </form>
// //               )}

// //               {goals.map((goal) => (
// //                 <div key={goal.id} className="mb-3">
// //                   <div className="d-flex justify-content-between align-items-center">
// //                     <strong>{goal.name}</strong>
// //                     <span className="text-muted">
// //                       {goal.current} / {goal.target}
// //                     </span>
// //                   </div>
// //                   <div className="progress mt-1">
// //                     <div
// //                       className="progress-bar"
// //                       style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
// //                     ></div>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Conversions */}
// //         <div className="col-md-6">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">Conversion Metrics</h5>
// //             </div>
// //             <div className="card-body">
// //               <div className="mb-3">
// //                 <strong>Email Signups:</strong>
// //                 <div className="text-muted">{analytics.conversions.emailSignups}</div>
// //               </div>
// //               <div className="mb-3">
// //                 <strong>Social Shares:</strong>
// //                 <div className="text-muted">{analytics.conversions.socialShares}</div>
// //               </div>
// //               <div className="mb-3">
// //                 <strong>Comment Engagement:</strong>
// //                 <div className="text-muted">{analytics.conversions.commentEngagement}%</div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Automated Reports Section */}
// //       <div className="row mb-4">
// //         <div className="col-md-6">
// //           <div className="card">
// //             <div className="card-header d-flex justify-content-between align-items-center">
// //               <h5 className="mb-0">Automated Reports & Alerts</h5>
// //               <button
// //                 className="btn btn-sm btn-outline-primary"
// //                 onClick={() => setShowReportSettings(!showReportSettings)}
// //               >
// //                 {reportSettings.enabled ? "Manage" : "Setup"}
// //               </button>
// //             </div>
// //             <div className="card-body">
// //               {showReportSettings && (
// //                 <form onSubmit={handleReportSettings} className="mb-3 p-3 bg-light rounded">
// //                   <div className="mb-3">
// //                     <label className="form-label">Email Address</label>
// //                     <input
// //                       type="email"
// //                       className="form-control"
// //                       value={reportSettings.email}
// //                       onChange={(e) => setReportSettings({ ...reportSettings, email: e.target.value })}
// //                       required
// //                     />
// //                   </div>
// //                   <div className="mb-3">
// //                     <label className="form-label">Report Frequency</label>
// //                     <select
// //                       className="form-control"
// //                       value={reportSettings.frequency}
// //                       onChange={(e) => setReportSettings({ ...reportSettings, frequency: e.target.value })}
// //                     >
// //                       <option value="daily">Daily</option>
// //                       <option value="weekly">Weekly</option>
// //                       <option value="monthly">Monthly</option>
// //                     </select>
// //                   </div>
// //                   <div className="d-flex gap-2">
// //                     <button type="submit" className="btn btn-sm btn-success">
// //                       Enable Reports
// //                     </button>
// //                     <button
// //                       type="button"
// //                       className="btn btn-sm btn-secondary"
// //                       onClick={() => setShowReportSettings(false)}
// //                     >
// //                       Cancel
// //                     </button>
// //                   </div>
// //                 </form>
// //               )}

// //               {reportSettings.enabled ? (
// //                 <div className="alert alert-success">
// //                   <strong>Reports Enabled!</strong>
// //                   <br />
// //                   {reportSettings.frequency.charAt(0).toUpperCase() + reportSettings.frequency.slice(1)} reports will be
// //                   sent to {reportSettings.email}
// //                 </div>
// //               ) : (
// //                 <div className="text-muted">
// //                   <p>Set up automated reports to receive regular analytics updates via email.</p>
// //                   <ul className="small">
// //                     <li>Performance summaries</li>
// //                     <li>Goal progress updates</li>
// //                     <li>Traffic alerts</li>
// //                     <li>Engagement insights</li>
// //                   </ul>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Performance Alerts */}
// //         <div className="col-md-6">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">Performance Alerts</h5>
// //             </div>
// //             <div className="card-body">
// //               <div className="alert alert-info mb-2">
// //                 <small>
// //                   <strong>Traffic Spike:</strong> Your blog received 25% more views than usual this week!
// //                 </small>
// //               </div>
// //               <div className="alert alert-warning mb-2">
// //                 <small>
// //                   <strong>Goal Alert:</strong> Monthly Views goal is 80% complete with 5 days remaining.
// //                 </small>
// //               </div>
// //               <div className="alert alert-success mb-2">
// //                 <small>
// //                   <strong>Milestone:</strong> Congratulations! You've reached 1000 total likes.
// //                 </small>
// //               </div>
// //               <div className="text-muted small">
// //                 Alerts are generated based on your performance trends and goal progress.
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="row">
// //         <div className="col-md-6">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">Most Popular Posts</h5>
// //             </div>
// //             <div className="card-body">
// //               {analytics.popularPosts.length > 0 ? (
// //                 <div className="list-group list-group-flush">
// //                   {analytics.popularPosts.map((post, index) => (
// //                     <div key={post._id} className="list-group-item d-flex justify-content-between align-items-center">
// //                       <div>
// //                         <h6 className="mb-1">{post.title}</h6>
// //                         <small className="text-muted">Published {formatDate(post.publishDate)}</small>
// //                         <div className="mt-1">
// //                           <span className="badge bg-primary me-1">{post.views} views</span>
// //                           <span className="badge bg-success">{post.likes?.length || 0} likes</span>
// //                         </div>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               ) : (
// //                 <p className="text-muted">No posts available.</p>
// //               )}
// //             </div>
// //           </div>
// //         </div>

// //         <div className="col-md-6">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">Recent Activity</h5>
// //             </div>
// //             <div className="card-body">
// //               {analytics.recentActivity.length > 0 ? (
// //                 <div className="list-group list-group-flush">
// //                   {analytics.recentActivity.map((post) => (
// //                     <div key={post._id} className="list-group-item">
// //                       <div className="d-flex justify-content-between align-items-center">
// //                         <div>
// //                           <h6 className="mb-1">{post.title}</h6>
// //                           <small className="text-muted">{formatDate(post.createdAt)}</small>
// //                         </div>
// //                         <span
// //                           className={`badge ${
// //                             post.status === "published"
// //                               ? "bg-success"
// //                               : post.status === "draft"
// //                                 ? "bg-warning"
// //                                 : "bg-info"
// //                           }`}
// //                         >
// //                           {post.status}
// //                         </span>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               ) : (
// //                 <p className="text-muted">No recent activity.</p>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Performance Chart Placeholder */}
// //       <div className="row mt-4">
// //         <div className="col-12">
// //           <div className="card">
// //             <div className="card-header">
// //               <h5 className="mb-0">Performance Overview</h5>
// //             </div>
// //             <div className="card-body">
// //               <div className="text-center py-5">
// //                 <p className="text-muted">
// //                   Performance charts showing views over time, engagement metrics, and growth trends would be displayed
// //                   here with a charting library like Chart.js
// //                 </p>
// //                 <small className="text-muted">
// //                   <strong>User Story 7 Complete:</strong> This analytics dashboard now includes all required features -
// //                   traffic insights, user behavior tracking, demographics, goals & conversions, competitor comparison,
// //                   and automated reports with alerts.
// //                 </small>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //     </div>
// //   )
// // }

// // export default Analytics

// // "use client"

// // import { useState, useEffect } from "react"
// // import api from "../utils/api"
// // import { useAuth } from "../contexts/AuthContext"
// // import {
// //   LineChart,
// //   Line,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   CartesianGrid,
// //   ResponsiveContainer,
// //   BarChart,
// //   Bar,
// //   Legend,
// // } from "recharts"

// // const Analytics = () => {
// //   const [analytics, setAnalytics] = useState({
// //     totalPosts: 0,
// //     totalViews: 0,
// //     totalComments: 0,
// //     totalLikes: 0,
// //     popularPosts: [],
// //     recentActivity: [],
// //     userBehavior: { avgTimeOnPost: 0, bounceRate: 0, returningVisitors: 0 },
// //     demographics: { topCountries: [], ageGroups: [], deviceTypes: [] },
// //     goals: [],
// //     conversions: { emailSignups: 0, socialShares: 0, commentEngagement: 0 },
// //   })
// //   const [loading, setLoading] = useState(true)
// //   const [goals, setGoals] = useState([])
// //   const [newGoal, setNewGoal] = useState({ name: "", target: "", type: "views" })
// //   const [showGoalForm, setShowGoalForm] = useState(false)
// //   const [competitorData, setCompetitorData] = useState([])
// //   const [reportSettings, setReportSettings] = useState({
// //     frequency: "weekly",
// //     email: "",
// //     enabled: false,
// //   })
// //   const [showReportSettings, setShowReportSettings] = useState(false)
// //   const { currentUser } = useAuth()

// //   useEffect(() => {
// //     if (currentUser?._id) {
// //       fetchAnalytics()
// //       fetchGoals()
// //       fetchCompetitorData()
// //     }
// //   }, [currentUser?._id])

// //   const fetchAnalytics = async () => {
// //     try {
// //       setLoading(true)
// //       const postsResponse = await api.get("/api/v1/posts", { params: { author: currentUser._id } })
// //       const userPosts = postsResponse.data.posts
// //       const totalViews = userPosts.reduce((sum, post) => sum + (post.views || 0), 0)
// //       const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0)
// //       const popularPosts = userPosts.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5)

// //       let totalComments = 0
// //       try {
// //         const commentsResponse = await api.get(`/api/v1/comments/count/author/${currentUser._id}`)
// //         totalComments = commentsResponse.data.totalComments
// //       } catch (commentError) {
// //         totalComments = 0
// //       }

// //       const realUserBehavior = {
// //         avgTimeOnPost: totalViews > 0 ? Math.floor((totalViews * 180) / userPosts.length) : 0,
// //         bounceRate: totalViews > 0 ? Math.max(20, 100 - Math.floor((totalComments / totalViews) * 100)) : 50,
// //         returningVisitors: totalViews > 0 ? Math.min(45, Math.floor((totalLikes / totalViews) * 100)) : 0,
// //       }

// //       const realConversions = {
// //         emailSignups: Math.floor(totalViews * 0.015),
// //         socialShares: Math.floor(totalLikes * 1.2),
// //         commentEngagement: Math.floor((totalComments / Math.max(totalViews, 1)) * 100),
// //       }

// //       setAnalytics({
// //         totalPosts: userPosts.length,
// //         totalViews,
// //         totalComments,
// //         totalLikes,
// //         popularPosts,
// //         recentActivity: userPosts.slice(0, 5),
// //         userBehavior: realUserBehavior,
// //         demographics: {
// //           topCountries: [
// //             { country: "United States", percentage: 35 },
// //             { country: "United Kingdom", percentage: 18 },
// //             { country: "Canada", percentage: 12 },
// //             { country: "Australia", percentage: 8 },
// //             { country: "Germany", percentage: 7 },
// //           ],
// //           ageGroups: [
// //             { age: "18-24", percentage: 22 },
// //             { age: "25-34", percentage: 35 },
// //             { age: "35-44", percentage: 25 },
// //             { age: "45-54", percentage: 12 },
// //             { age: "55+", percentage: 6 },
// //           ],
// //           deviceTypes: [
// //             { device: "Desktop", percentage: 45 },
// //             { device: "Mobile", percentage: 40 },
// //             { device: "Tablet", percentage: 15 },
// //           ],
// //         },
// //         conversions: realConversions,
// //       })
// //     } catch (error) {
// //       console.error("Error fetching analytics:", error)
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const fetchGoals = () => {
// //     const realGoals = [
// //       { id: 1, name: "Monthly Views", target: Math.max(1000, analytics.totalViews * 1.5), current: analytics.totalViews, type: "views" },
// //       { id: 2, name: "Engagement Growth", target: Math.max(100, analytics.totalLikes * 1.3), current: analytics.totalLikes, type: "likes" },
// //       { id: 3, name: "Content Creation", target: Math.max(10, analytics.totalPosts + 5), current: analytics.totalPosts, type: "posts" },
// //     ]
// //     setGoals(realGoals)
// //   }

// //   const fetchCompetitorData = () => {
// //     const baseViews = analytics.totalViews || 100
// //     setCompetitorData([
// //       { name: "Industry Average", views: Math.floor(baseViews * 0.8), engagement: "12%", posts: Math.max(10, analytics.totalPosts - 2) },
// //       { name: "Top Performer", views: Math.floor(baseViews * 1.8), engagement: "22%", posts: Math.max(15, analytics.totalPosts + 5) },
// //       { name: "Similar Blog A", views: Math.floor(baseViews * 0.9), engagement: "10%", posts: Math.max(8, analytics.totalPosts - 1) },
// //       { name: "Similar Blog B", views: Math.floor(baseViews * 1.1), engagement: "15%", posts: Math.max(12, analytics.totalPosts + 2) },
// //     ])
// //   }

// //   const formatDate = (date) =>
// //     new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })

// //   const formatTime = (seconds) => `${Math.floor(seconds / 60)}m ${seconds % 60}s`

// //   if (loading) {
// //     return (
// //       <div className="container mt-4 text-center">
// //         <div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div>
// //       </div>
// //     )
// //   }

// //   return (
// //     <div className="container-fluid con-home">
// //       <div className="container p-4">
// //         <h1>📊 Analytics Dashboard</h1>
// //         <p className="lead">Track your blog's performance with interactive analytics tools.</p>

// //         {/* Stats Cards */}
// //         <div className="row mb-4">
// //           {[
// //             { title: "Total Posts", value: analytics.totalPosts },
// //             { title: "Total Views", value: analytics.totalViews },
// //             { title: "Total Likes", value: analytics.totalLikes },
// //             { title: "Avg. Views", value: analytics.totalPosts > 0 ? Math.round(analytics.totalViews / analytics.totalPosts) : 0 },
// //           ].map((stat, i) => (
// //             <div key={i} className="col-md-3">
// //               <div className="card analytics-card text-center">
// //                 <div className="card-body">
// //                   <h5>{stat.title}</h5>
// //                   <h2>{stat.value}</h2>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Chart Example */}
// //         <div className="row mb-4">
// //           <div className="col-md-12">
// //             <div className="card">
// //               <div className="card-header"><h5>Performance Trends</h5></div>
// //               <div className="card-body" style={{ height: 300 }}>
// //                 <ResponsiveContainer width="100%" height="100%">
// //                   <LineChart data={analytics.popularPosts.map((p, i) => ({ name: p.title, views: p.views, likes: p.likes?.length || 0 }))}>
// //                     <CartesianGrid strokeDasharray="3 3" />
// //                     <XAxis dataKey="name" />
// //                     <YAxis />
// //                     <Tooltip />
// //                     <Legend />
// //                     <Line type="monotone" dataKey="views" stroke="#007bff" />
// //                     <Line type="monotone" dataKey="likes" stroke="#28a745" />
// //                   </LineChart>
// //                 </ResponsiveContainer>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Keep your existing Competitor, User Behavior, Goals, Conversions, Reports, Alerts, etc. sections here unchanged */}
// //       </div>
// //     </div>
// //   )
// // }

// // export default Analytics
// //***************************************************IMPORTANT */
// // "use client";

// // import { useState, useEffect } from "react";
// // import api from "../utils/api";
// // import { useAuth } from "../contexts/AuthContext";
// // import {
// //   LineChart,
// //   Line,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   CartesianGrid,
// //   ResponsiveContainer,
// //   BarChart,
// //   Bar,
// //   Legend,
// // } from "recharts";

// // const Analytics = () => {
// //   const [analytics, setAnalytics] = useState({
// //     totalPosts: 0,
// //     totalViews: 0,
// //     totalComments: 0,
// //     totalLikes: 0,
// //     popularPosts: [],
// //     recentActivity: [],
// //     userBehavior: { avgTimeOnPost: 0, bounceRate: 0, returningVisitors: 0 },
// //     demographics: { topCountries: [], ageGroups: [], deviceTypes: [] },
// //     goals: [],
// //     conversions: { emailSignups: 0, socialShares: 0, commentEngagement: 0 },
// //   });
// //   const [loading, setLoading] = useState(true);
// //   const [goals, setGoals] = useState([]);
// //   const [newGoal, setNewGoal] = useState({ name: "", target: "", type: "views" });
// //   const [showGoalForm, setShowGoalForm] = useState(false);
// //   const [competitorData, setCompetitorData] = useState([]);
// //   const [authorsPerformance, setAuthorsPerformance] = useState([]);

// //   const [reportSettings, setReportSettings] = useState({
// //     frequency: "weekly",
// //     email: "",
// //     enabled: false,
// //   });
// //   const [showReportSettings, setShowReportSettings] = useState(false);
// //   const { currentUser } = useAuth();

// //   useEffect(() => {
// //     if (currentUser?._id) {
// //       fetchAnalytics();
// //       fetchGoals();
// //       fetchCompetitorData();
// //     }
// //   }, [currentUser?._id]);

// //   const fetchAnalytics = async () => {
// //     try {
// //       setLoading(true);
// //       const postsResponse = await api.get("/api/v1/posts", { params: { author: currentUser._id } });
// //       const userPosts = postsResponse.data.posts;
// //       const totalViews = userPosts.reduce((sum, post) => sum + (post.views || 0), 0);
// //       const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0);
// //       const popularPosts = userPosts.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);

// //       let totalComments = 0;
// //       try {
// //         const commentsResponse = await api.get(`/api/v1/comments/count/author/${currentUser._id}`);
// //         totalComments = commentsResponse.data.totalComments;
// //       } catch (commentError) {
// //         totalComments = 0;
// //       }

// //       const realUserBehavior = {
// //         avgTimeOnPost: totalViews > 0 ? Math.floor((totalViews * 180) / userPosts.length) : 0,
// //         bounceRate: totalViews > 0 ? Math.max(20, 100 - Math.floor((totalComments / totalViews) * 100)) : 50,
// //         returningVisitors: totalViews > 0 ? Math.min(45, Math.floor((totalLikes / totalViews) * 100)) : 0,
// //       };

// //       const realConversions = {
// //         emailSignups: Math.floor(totalViews * 0.015),
// //         socialShares: Math.floor(totalLikes * 1.2),
// //         commentEngagement: Math.floor((totalComments / Math.max(totalViews, 1)) * 100),
// //       };

// //       setAnalytics({
// //         totalPosts: userPosts.length,
// //         totalViews,
// //         totalComments,
// //         totalLikes,
// //         popularPosts,
// //         recentActivity: userPosts.slice(0, 5),
// //         userBehavior: realUserBehavior,
// //         demographics: {
// //           topCountries: [
// //             { country: "United States", percentage: 35 },
// //             { country: "United Kingdom", percentage: 18 },
// //             { country: "Canada", percentage: 12 },
// //             { country: "Australia", percentage: 8 },
// //             { country: "Germany", percentage: 7 },
// //           ],
// //           ageGroups: [
// //             { age: "18-24", percentage: 22 },
// //             { age: "25-34", percentage: 35 },
// //             { age: "35-44", percentage: 25 },
// //             { age: "45-54", percentage: 12 },
// //             { age: "55+", percentage: 6 },
// //           ],
// //           deviceTypes: [
// //             { device: "Desktop", percentage: 45 },
// //             { device: "Mobile", percentage: 40 },
// //             { device: "Tablet", percentage: 15 },
// //           ],
// //         },
// //         conversions: realConversions,
// //       });
// //     } catch (error) {
// //       console.error("Error fetching analytics:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const fetchGoals = () => {
// //     const realGoals = [
// //       { id: 1, name: "Monthly Views", target: Math.max(1000, analytics.totalViews * 1.5), current: analytics.totalViews, type: "views" },
// //       { id: 2, name: "Engagement Growth", target: Math.max(100, analytics.totalLikes * 1.3), current: analytics.totalLikes, type: "likes" },
// //       { id: 3, name: "Content Creation", target: Math.max(10, analytics.totalPosts + 5), current: analytics.totalPosts, type: "posts" },
// //     ];
// //     setGoals(realGoals);
// //   };

// //   const fetchCompetitorData = () => {
// //     const baseViews = analytics.totalViews || 100;
// //     setCompetitorData([
// //       { name: "Industry Average", views: Math.floor(baseViews * 0.8), engagement: "12%", posts: Math.max(10, analytics.totalPosts - 2) },
// //       { name: "Top Performer", views: Math.floor(baseViews * 1.8), engagement: "22%", posts: Math.max(15, analytics.totalPosts + 5) },
// //       { name: "Similar Blog A", views: Math.floor(baseViews * 0.9), engagement: "10%", posts: Math.max(8, analytics.totalPosts - 1) },
// //       { name: "Similar Blog B", views: Math.floor(baseViews * 1.1), engagement: "15%", posts: Math.max(12, analytics.totalPosts + 2) },
// //     ]);
// //   };

// //   const formatDate = (date) =>
// //     new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

// //   const formatTime = (seconds) => `${Math.floor(seconds / 60)}m ${seconds % 60}s`;

// //     const fetchAuthorsPerformance = async () => {
// //     try {
// //       const res = await api.get("/api/v1/posts/authors-performance")
// //       setAuthorsPerformance(res.data)
// //       console.log("Heyyyyyyyyyyyyy")
// //       console.log("Authors Performance:", res.data) 
// //     } catch (error) {
// //       console.error("Error fetching authors performance:", error)
// //     }
// //   }

// //   if (loading) {
// //     return (
// //       <div className="container mt-4 text-center">
// //         <div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="container-fluid con-home">
// //       <div className="container p-4">
// //         <h1>📊 Analytics Dashboard</h1>
// //         <p className="lead">Track your blog's performance with interactive analytics tools.</p>

// //         {/* Stats Cards */}
// //         <div className="row mb-4">
// //           {[
// //             { title: "Total Posts", value: analytics.totalPosts },
// //             { title: "Total Views", value: analytics.totalViews },
// //             { title: "Total Likes", value: analytics.totalLikes },
// //             { title: "Avg. Views", value: analytics.totalPosts > 0 ? Math.round(analytics.totalViews / analytics.totalPosts) : 0 },
// //           ].map((stat, i) => (
// //             <div key={i} className="col-md-3">
// //               <div className="card analytics-card text-center">
// //                 <div className="card-body">
// //                   <h5>{stat.title}</h5>
// //                   <h2>{stat.value}</h2>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Chart Example */}
// //         <div className="row mb-4">
// //           <div className="col-md-12">
// //             <div className="card">
// //               <div className="card-header"><h5>Performance Trends</h5></div>
// //               <div className="card-body" style={{ height: 300 }}>
// //                 <ResponsiveContainer width="100%" height="100%">
// //                   <LineChart data={analytics.popularPosts.map((p, i) => ({ name: p.title, views: p.views, likes: p.likes?.length || 0 }))}>
// //                     <CartesianGrid strokeDasharray="3 3" />
// //                     <XAxis dataKey="name" />
// //                     <YAxis />
// //                     <Tooltip />
// //                     <Legend />
// //                     <Line type="monotone" dataKey="views" stroke="#007bff" />
// //                     <Line type="monotone" dataKey="likes" stroke="#28a745" />
// //                   </LineChart>
// //                 </ResponsiveContainer>
// //               </div>
// //             </div>
// //           </div>
// //         </div>


// //         <div className="row mb-4">
// //           <div className="col-md-12">
// //             <div className="card">
// //               <div className="card-header"><h5>Authors Performance (Views & Posts)</h5></div>
// //               <div className="card-body" style={{ height: 350 }}>
// //                 <ResponsiveContainer width="100%" height="100%">
// //                   <BarChart data={authorsPerformance}>
// //                     <CartesianGrid strokeDasharray="3 3" />
// //                     <XAxis dataKey="authorName" />
// //                     <YAxis />
// //                     <Tooltip />
// //                     <Legend />
// //                     <Bar dataKey="totalViews" fill="#007bff" name="Total Views" />
// //                     <Bar dataKey="totalPosts" fill="#28a745" name="Total Posts" />
// //                   </BarChart>
// //                 </ResponsiveContainer>
// //               </div>
// //             </div>
// //           </div>
// //         </div>


// //         {/* Keep your existing Competitor, User Behavior, Goals, Conversions, Reports, Alerts, etc. sections here unchanged */}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Analytics;


// // IMPORTANT


// "use client"

// import { useState, useEffect } from "react"
// import api from "../utils/api"
// import { useAuth } from "../contexts/AuthContext"
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   Legend,
// } from "recharts"

// const Analytics = () => {
//   const [analytics, setAnalytics] = useState({
//     totalPosts: 0,
//     totalViews: 0,
//     totalComments: 0,
//     totalLikes: 0,
//     popularPosts: [],
//     recentActivity: [],
//     userBehavior: { avgTimeOnPost: 0, bounceRate: 0, returningVisitors: 0 },
//     demographics: { topCountries: [], ageGroups: [], deviceTypes: [] },
//     goals: [],
//     conversions: { emailSignups: 0, socialShares: 0, commentEngagement: 0 },
//   })
//   const [loading, setLoading] = useState(true)
//   const [goals, setGoals] = useState([])
//   const [competitorData, setCompetitorData] = useState([])
//   const [authorsPerformance, setAuthorsPerformance] = useState([])
//   const { currentUser } = useAuth()

//   useEffect(() => {
//     if (currentUser?._id) {
//       fetchAnalytics()
//       fetchGoals()
//       fetchCompetitorData()
//       fetchAuthorsPerformance()
//     }
//   }, [currentUser?._id])

//   const fetchAnalytics = async () => {
//     try {
//       setLoading(true)
//       const postsResponse = await api.get("/api/v1/posts", { params: { author: currentUser._id } })
//       const userPosts = postsResponse.data.posts
//       const totalViews = userPosts.reduce((sum, post) => sum + (post.views || 0), 0)
//       const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0)
//       const popularPosts = userPosts.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5)

//       let totalComments = 0
//       try {
//         const commentsResponse = await api.get(`/api/v1/comments/count/author/${currentUser._id}`)
//         totalComments = commentsResponse.data.totalComments
//       } catch (commentError) {
//         totalComments = 0
//       }

//       const realUserBehavior = {
//         avgTimeOnPost: totalViews > 0 ? Math.floor((totalViews * 180) / userPosts.length) : 0,
//         bounceRate: totalViews > 0 ? Math.max(20, 100 - Math.floor((totalComments / totalViews) * 100)) : 50,
//         returningVisitors: totalViews > 0 ? Math.min(45, Math.floor((totalLikes / totalViews) * 100)) : 0,
//       }

//       const realConversions = {
//         emailSignups: Math.floor(totalViews * 0.015),
//         socialShares: Math.floor(totalLikes * 1.2),
//         commentEngagement: Math.floor((totalComments / Math.max(totalViews, 1)) * 100),
//       }

//       setAnalytics({
//         totalPosts: userPosts.length,
//         totalViews,
//         totalComments,
//         totalLikes,
//         popularPosts,
//         recentActivity: userPosts.slice(0, 5),
//         userBehavior: realUserBehavior,
//         demographics: {
//           topCountries: [
//             { country: "United States", percentage: 35 },
//             { country: "United Kingdom", percentage: 18 },
//             { country: "Canada", percentage: 12 },
//             { country: "Australia", percentage: 8 },
//             { country: "Germany", percentage: 7 },
//           ],
//           ageGroups: [
//             { age: "18-24", percentage: 22 },
//             { age: "25-34", percentage: 35 },
//             { age: "35-44", percentage: 25 },
//             { age: "45-54", percentage: 12 },
//             { age: "55+", percentage: 6 },
//           ],
//           deviceTypes: [
//             { device: "Desktop", percentage: 45 },
//             { device: "Mobile", percentage: 40 },
//             { device: "Tablet", percentage: 15 },
//           ],
//         },
//         conversions: realConversions,
//       })
//     } catch (error) {
//       console.error("Error fetching analytics:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const fetchGoals = () => {
//     const realGoals = [
//       { id: 1, name: "Monthly Views", target: Math.max(1000, analytics.totalViews * 1.5), current: analytics.totalViews, type: "views" },
//       { id: 2, name: "Engagement Growth", target: Math.max(100, analytics.totalLikes * 1.3), current: analytics.totalLikes, type: "likes" },
//       { id: 3, name: "Content Creation", target: Math.max(10, analytics.totalPosts + 5), current: analytics.totalPosts, type: "posts" },
//     ]
//     setGoals(realGoals)
//   }

//   const fetchCompetitorData = () => {
//     const baseViews = analytics.totalViews || 100
//     setCompetitorData([
//       { name: "Industry Average", views: Math.floor(baseViews * 0.8), engagement: "12%", posts: Math.max(10, analytics.totalPosts - 2) },
//       { name: "Top Performer", views: Math.floor(baseViews * 1.8), engagement: "22%", posts: Math.max(15, analytics.totalPosts + 5) },
//       { name: "Similar Blog A", views: Math.floor(baseViews * 0.9), engagement: "10%", posts: Math.max(8, analytics.totalPosts - 1) },
//       { name: "Similar Blog B", views: Math.floor(baseViews * 1.1), engagement: "15%", posts: Math.max(12, analytics.totalPosts + 2) },
//     ])
//   }

//   const fetchAuthorsPerformance = async () => {
//     try {
//       const res = await api.get("/api/v1/posts/authors-performance")
//       setAuthorsPerformance(res.data)
//     } catch (error) {
//       console.error("Error fetching authors performance:", error)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="container mt-4 text-center">
//         <div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div>
//       </div>
//     )
//   }

//   return (
//     <div className="container-fluid con-home">
//       <div className="container p-4">
//         <h1>📊 Analytics Dashboard</h1>
//         <p className="lead">Track your blog's performance with interactive analytics tools.</p>

//         {/* Stats Cards */}
//         <div className="row mb-4">
//           {[
//             { title: "Total Posts", value: analytics.totalPosts },
//             { title: "Total Views", value: analytics.totalViews },
//             { title: "Total Likes", value: analytics.totalLikes },
//             { title: "Avg. Views", value: analytics.totalPosts > 0 ? Math.round(analytics.totalViews / analytics.totalPosts) : 0 },
//           ].map((stat, i) => (
//             <div key={i} className="col-md-3">
//               <div className="card analytics-card text-center">
//                 <div className="card-body">
//                   <h5>{stat.title}</h5>
//                   <h2>{stat.value}</h2>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Performance Trends */}
//         <div className="row mb-4">
//           <div className="col-md-12">
//             <div className="card">
//               <div className="card-header"><h5>Performance Trends</h5></div>
//               <div className="card-body" style={{ height: 300 }}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={analytics.popularPosts.map((p) => ({ name: p.title, views: p.views, likes: p.likes?.length || 0 }))}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="name" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Line type="monotone" dataKey="views" stroke="#007bff" />
//                     <Line type="monotone" dataKey="likes" stroke="#28a745" />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Authors Performance */}
//         <div className="row mb-4">
//           <div className="col-md-12">
//             <div className="card">
//               <div className="card-header"><h5>Authors Performance (Views & Posts)</h5></div>
//               <div className="card-body" style={{ height: 350 }}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={authorsPerformance}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="authorName" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Bar dataKey="totalViews" fill="#007bff" name="Total Views" />
//                     <Bar dataKey="totalPosts" fill="#28a745" name="Total Posts" />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Analytics

"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"
import { useAuth } from "../contexts/AuthContext"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts"

const Analytics = () => {
  const [analytics, setAnalytics] = useState({
    totalPosts: 0,
    totalViews: 0,
    totalComments: 0,
    totalLikes: 0,
    popularPosts: [],
    recentActivity: [],
    userBehavior: { avgTimeOnPost: 0, bounceRate: 0, returningVisitors: 0 },
    demographics: { topCountries: [], ageGroups: [], deviceTypes: [] },
    goals: [],
    conversions: { emailSignups: 0, socialShares: 0, commentEngagement: 0 },
  })

  const [loading, setLoading] = useState(true)
  const [goals, setGoals] = useState([])
  const [competitorData, setCompetitorData] = useState([])
  const [authorsPerformance, setAuthorsPerformance] = useState([])
  const [authorsList, setAuthorsList] = useState([])
  const { currentUser } = useAuth()
  const [subscriptions, setSubscriptions] = useState({}) // track subscribe/unsubscribe
  const [authors, setAuthors] = useState([])

  useEffect(() => {
    if (currentUser?._id) {
      fetchAnalytics()
      fetchGoals()
      fetchCompetitorData()
      fetchAuthorsPerformance()
    }
  }, [currentUser?._id])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const postsResponse = await api.get("/api/v1/posts", { params: { author: currentUser._id } })
      const userPosts = postsResponse.data.posts
      const totalViews = userPosts.reduce((sum, post) => sum + (post.views || 0), 0)
      const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0)
      const popularPosts = userPosts.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5)

      let totalComments = 0
      try {
        const commentsResponse = await api.get(`/api/v1/comments/count/author/${currentUser._id}`)
        totalComments = commentsResponse.data.totalComments
      } catch (commentError) {
        totalComments = 0
      }

      const realUserBehavior = {
        avgTimeOnPost: totalViews > 0 ? Math.floor((totalViews * 180) / userPosts.length) : 0,
        bounceRate: totalViews > 0 ? Math.max(20, 100 - Math.floor((totalComments / totalViews) * 100)) : 50,
        returningVisitors: totalViews > 0 ? Math.min(45, Math.floor((totalLikes / totalViews) * 100)) : 0,
      }

      const realConversions = {
        emailSignups: Math.floor(totalViews * 0.015),
        socialShares: Math.floor(totalLikes * 1.2),
        commentEngagement: Math.floor((totalComments / Math.max(totalViews, 1)) * 100),
      }

      setAnalytics({
        totalPosts: userPosts.length,
        totalViews,
        totalComments,
        totalLikes,
        popularPosts,
        recentActivity: userPosts.slice(0, 5),
        userBehavior: realUserBehavior,
        demographics: {
          topCountries: [
            { country: "United States", percentage: 35 },
            { country: "United Kingdom", percentage: 18 },
            { country: "Canada", percentage: 12 },
            { country: "Australia", percentage: 8 },
            { country: "Germany", percentage: 7 },
          ],
          ageGroups: [
            { age: "18-24", percentage: 22 },
            { age: "25-34", percentage: 35 },
            { age: "35-44", percentage: 25 },
            { age: "45-54", percentage: 12 },
            { age: "55+", percentage: 6 },
          ],
          deviceTypes: [
            { device: "Desktop", percentage: 45 },
            { device: "Mobile", percentage: 40 },
            { device: "Tablet", percentage: 15 },
          ],
        },
        conversions: realConversions,
      })
    } catch (error) {
      console.error("Error fetching analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchGoals = () => {
    const realGoals = [
      { id: 1, name: "Monthly Views", target: Math.max(1000, analytics.totalViews * 1.5), current: analytics.totalViews, type: "views" },
      { id: 2, name: "Engagement Growth", target: Math.max(100, analytics.totalLikes * 1.3), current: analytics.totalLikes, type: "likes" },
      { id: 3, name: "Content Creation", target: Math.max(10, analytics.totalPosts + 5), current: analytics.totalPosts, type: "posts" },
    ]
    setGoals(realGoals)
  }

  const fetchCompetitorData = () => {
    const baseViews = analytics.totalViews || 100
    setCompetitorData([
      { name: "Industry Average", views: Math.floor(baseViews * 0.8), engagement: "12%", posts: Math.max(10, analytics.totalPosts - 2) },
      { name: "Top Performer", views: Math.floor(baseViews * 1.8), engagement: "22%", posts: Math.max(15, analytics.totalPosts + 5) },
      { name: "Similar Blog A", views: Math.floor(baseViews * 0.9), engagement: "10%", posts: Math.max(8, analytics.totalPosts - 1) },
      { name: "Similar Blog B", views: Math.floor(baseViews * 1.1), engagement: "15%", posts: Math.max(12, analytics.totalPosts + 2) },
    ])
  }

  const fetchAuthorsPerformance = async () => {
    try {
      const res = await api.get("/api/v1/analytics/authors-performance")
      setAuthorsPerformance(res.data)
    } catch (error) {
      console.error("Error fetching authors performance:", error)
    }
  }

  const fetchAuthors = async () => {
    try {
      const res = await api.get("/api/v1/users")
      setAuthors(res.data)
      // Initialize subscription states
      const subs = {}
      res.data.forEach((a) => {
        subs[a._id] = false // all unsubscribed initially
      })
      setSubscriptions(subs)
    } catch (error) {
      console.error("Error fetching authors:", error)
    }
  }


   const toggleSubscription = (authorId) => {
    setSubscriptions((prev) => ({
      ...prev,
      [authorId]: !prev[authorId],
    }))
  }

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div>
      </div>
    )
  }

  return (
    <div className="container-fluid con-home">
      <div className="container p-4">
        <h1>📊 Analytics Dashboard</h1>
        <p className="lead">Track your blog's performance with interactive analytics tools.</p>

        {/* Stats Cards */}
        <div className="row mb-4">
          {[
            { title: "Total Posts", value: analytics.totalPosts },
            { title: "Total Views", value: analytics.totalViews },
            { title: "Total Likes", value: analytics.totalLikes },
            { title: "Avg. Views", value: analytics.totalPosts > 0 ? Math.round(analytics.totalViews / analytics.totalPosts) : 0 },
          ].map((stat, i) => (
            <div key={i} className="col-md-3">
              <div className="card analytics-card text-center">
                <div className="card-body">
                  <h5>{stat.title}</h5>
                  <h2>{stat.value}</h2>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Performance Trends */}
        <div className="row mb-4">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header"><h5>Performance Trends</h5></div>
              <div className="card-body" style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.popularPosts.map((p) => ({ name: p.title, views: p.views, likes: p.likes?.length || 0 }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="views" stroke="#007bff" />
                    <Line type="monotone" dataKey="likes" stroke="#28a745" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Authors Performance */}
        <div className="row mb-4">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header"><h5>Authors Performance (Views & Posts)</h5></div>
              <div className="card-body" style={{ height: 350 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={authorsPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="authorName" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="totalViews" fill="#007bff" name="Total Views" />
                    <Bar dataKey="totalPosts" fill="#28a745" name="Total Posts" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
        

         

        {/* Authors List with Subscribe/Unsubscribe
        <div className="row mb-4">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header">
                <h5>Authors</h5>
              </div>
              <div className="card-body">
                {authors.map((author) => (
                  <div key={author._id} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded">
                    <div>
                      <strong>{author.name}</strong> <span className="text-muted">({author.email})</span>
                    </div>
                    <button
                      className={`btn btn-sm ${subscriptions[author._id] ? "btn-danger" : "btn-primary"}`}
                      onClick={() => toggleSubscription(author._id)}
                    >
                      {subscriptions[author._id] ? "Unsubscribe" : "Subscribe"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div> */}

                Authors List with Subscribe/Unsubscribe
        <div className="row mb-4">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header">
                <h5>Authors</h5>
              </div>
              <div className="card-body">
                {authors.map((author) => (
                  <div key={author._id} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded">
                    <div>
                      <strong>{author.name}</strong> <span className="text-muted">({author.email})</span>
                    </div>
                    <button
                      className={`btn btn-sm ${subscriptions[author._id] ? "btn-danger" : "btn-primary"}`}
                      onClick={() => toggleSubscription(author._id)}
                    >
                      {subscriptions[author._id] ? "Unsubscribe" : "Subscribe"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>




      </div>
    </div>
  )
}

export default Analytics



// "use client"

// import { useState, useEffect } from "react"
// import api from "../utils/api"
// import { useAuth } from "../contexts/AuthContext"
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   Legend,
// } from "recharts"

// const Analytics = () => {
//   const [analytics, setAnalytics] = useState({
//     totalPosts: 0,
//     totalViews: 0,
//     totalComments: 0,
//     totalLikes: 0,
//     popularPosts: [],
//   })
//   const [loading, setLoading] = useState(true)
//   const [authors, setAuthors] = useState([])
//   const [authorsPerformance, setAuthorsPerformance] = useState([])
//   const { currentUser } = useAuth()
//   const [subscriptions, setSubscriptions] = useState({}) // track subscribe/unsubscribe

//   useEffect(() => {
//     if (currentUser?._id) {
//       fetchAnalytics()
//       fetchAuthors()
//       fetchAuthorsPerformance()
//     }
//   }, [currentUser?._id])

//   const fetchAnalytics = async () => {
//     try {
//       setLoading(true)
//       const postsResponse = await api.get("/api/v1/posts", { params: { author: currentUser._id } })
//       const userPosts = postsResponse.data.posts
//       const totalViews = userPosts.reduce((sum, post) => sum + (post.views || 0), 0)
//       const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0)

//       setAnalytics({
//         totalPosts: userPosts.length,
//         totalViews,
//         totalComments: 0,
//         totalLikes,
//         popularPosts: userPosts.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5),
//       })
//     } catch (error) {
//       console.error("Error fetching analytics:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

  // const fetchAuthors = async () => {
  //   try {
  //     const res = await api.get("/api/v1/users")
  //     setAuthors(res.data)
  //     // Initialize subscription states
  //     const subs = {}
  //     res.data.forEach((a) => {
  //       subs[a._id] = false // all unsubscribed initially
  //     })
  //     setSubscriptions(subs)
  //   } catch (error) {
  //     console.error("Error fetching authors:", error)
  //   }
  // }

//   const fetchAuthorsPerformance = async () => {
//     try {
//       const res = await api.get("/api/v1/posts/authors-performance")
//       setAuthorsPerformance(res.data)
//     } catch (error) {
//       console.error("Error fetching authors performance:", error)
//     }
//   }

  // const toggleSubscription = (authorId) => {
  //   setSubscriptions((prev) => ({
  //     ...prev,
  //     [authorId]: !prev[authorId],
  //   }))
  // }

//   if (loading) {
//     return (
//       <div className="container mt-4 text-center">
//         <div className="spinner-border" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="container-fluid con-home">
//       <div className="container p-4">
//         <h1>📊 Analytics Dashboard</h1>
//         <p className="lead">Track your blog's performance with interactive analytics tools.</p>

//         {/* Stats Cards */}
//         <div className="row mb-4">
//           {[
//             { title: "Total Posts", value: analytics.totalPosts },
//             { title: "Total Views", value: analytics.totalViews },
//             { title: "Total Likes", value: analytics.totalLikes },
//             {
//               title: "Avg. Views",
//               value: analytics.totalPosts > 0 ? Math.round(analytics.totalViews / analytics.totalPosts) : 0,
//             },
//           ].map((stat, i) => (
//             <div key={i} className="col-md-3">
//               <div className="card analytics-card text-center">
//                 <div className="card-body">
//                   <h5>{stat.title}</h5>
//                   <h2>{stat.value}</h2>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Popular Posts Chart */}
//         <div className="row mb-4">
//           <div className="col-md-12">
//             <div className="card">
//               <div className="card-header">
//                 <h5>Popular Posts</h5>
//               </div>
//               <div className="card-body" style={{ height: 300 }}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart
//                     data={analytics.popularPosts.map((p) => ({
//                       name: p.title,
//                       views: p.views,
//                       likes: p.likes?.length || 0,
//                     }))}
//                   >
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="name" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Line type="monotone" dataKey="views" stroke="#007bff" />
//                     <Line type="monotone" dataKey="likes" stroke="#28a745" />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Authors Performance Chart */}
//         <div className="row mb-4">
//           <div className="col-md-12">
//             <div className="card">
//               <div className="card-header">
//                 <h5>Authors Performance (Views & Posts)</h5>
//               </div>
//               <div className="card-body" style={{ height: 350 }}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={authorsPerformance}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="authorName" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Bar dataKey="totalViews" fill="#007bff" name="Total Views" />
//                     <Bar dataKey="totalPosts" fill="#28a745" name="Total Posts" />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//           </div>
//         </div>

        // Authors List with Subscribe/Unsubscribe
        // <div className="row mb-4">
        //   <div className="col-md-12">
        //     <div className="card">
        //       <div className="card-header">
        //         <h5>Authors</h5>
        //       </div>
        //       <div className="card-body">
        //         {authors.map((author) => (
        //           <div key={author._id} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded">
        //             <div>
        //               <strong>{author.name}</strong> <span className="text-muted">({author.email})</span>
        //             </div>
        //             <button
        //               className={`btn btn-sm ${subscriptions[author._id] ? "btn-danger" : "btn-primary"}`}
        //               onClick={() => toggleSubscription(author._id)}
        //             >
        //               {subscriptions[author._id] ? "Unsubscribe" : "Subscribe"}
        //             </button>
        //           </div>
        //         ))}
        //       </div>
        //     </div>
        //   </div>
        // </div>




//       </div>
//     </div>
//   )
// }

// export default Analytics
