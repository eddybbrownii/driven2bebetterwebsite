import { categories, videos } from '../data/videos.js'
import VideoPlayer from '../components/VideoPlayer.jsx'
import './VideosPage.css'

export default function VideosPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <p className="eyebrow">DRIVEN 2 BE BETTER • VIDEOS</p>
          <h1>
            Move With Me. <span>Wherever You Are.</span>
          </h1>
          <p className="lead">
            Short classes and practical ideas you can use at home, at work, or
            on the road. Immersive journeys offer a quiet space to unwind when you’re off duty.
          </p>
        </div>
      </section>

      <section className="video-library">
        <div className="container">
          {categories.map((category) => {
            const categoryVideos = videos.filter(
              (video) => video.category === category.id,
            )

            if (categoryVideos.length === 0) return null

            return (
              <div className={`video-category${category.id === 'immersive-journeys' ? ' immersive-category' : ''}`} key={category.id}>
                <h2>{category.title}</h2>
                {category.id === 'immersive-journeys' && (
                  <p className="video-series-note immersive-tagline">Your gateway to the soul.</p>
                )}
                {category.id === 'coach-series' && (
                  <p className="video-series-note">Meet the fictional, AI-assisted Driven coaches. These short introductions complement Eddy’s real-life movement instruction.</p>
                )}

                <div className="video-grid">
                  {categoryVideos.map((video) => (
                    <article className={`video-card${category.id === 'immersive-journeys' ? ' immersive-card' : ''}`} key={video.id}>
                      <VideoPlayer video={video} />
                      {video.access && <p className="immersive-meta">{video.access} · {video.duration}</p>}
                      {video.title && <h3>{video.title}</h3>}
                      {video.description && <p>{video.description}</p>}
                      {video.credits && (
                        <>
                          <p className="immersive-safety">Listen or watch while resting, never while driving or operating equipment.</p>
                          <details className="immersive-credits">
                            <summary>Sound &amp; visual credits</summary>
                            <p>Authentic field recordings by <a href="https://freesound.org/people/lakewoodsound/">lakewoodsound</a>: <a href="https://freesound.org/s/752567/">Shay #2: Departure 1</a>, <a href="https://freesound.org/s/752578/">Shay #5: Departure</a>, and <a href="https://freesound.org/s/752579/">Shay #5: Distant Whistle</a>. Licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Edited, crossfaded, filtered, and mixed with original narration. Visuals are AI-assisted still imagery with slow camera movement.</p>
                          </details>
                        </>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
