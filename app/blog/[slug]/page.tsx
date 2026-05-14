import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { getBlogPostBySlug, blogPosts, blogCategories } from "@/lib/blog-data"
import { Calendar, Clock, User, Tag, ArrowLeft, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug)

  if (!post) {
    return {
      title: "ไม่พบบทความ",
    }
  }

  return {
    title: `${post.title} - Fire Safety Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: post.tags,
    },
  }
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = blogPosts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3)

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Back Button */}
        <section className="py-6 border-b border-border">
          <div className="container mx-auto px-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                กลับไปบทความทั้งหมด
              </Link>
            </Button>
          </div>
        </section>

        {/* Article Header */}
        <article className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Category Badge */}
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary text-primary-foreground">
                  {blogCategories.find((cat) => cat.id === post.category)?.name}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{post.title}</h1>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {new Date(post.publishedAt).toLocaleDateString("th-TH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime}</span>
                </div>
                <Button variant="ghost" size="sm" className="ml-auto">
                  <Share2 className="mr-2 h-4 w-4" />
                  แชร์บทความ
                </Button>
              </div>

              {/* Featured Image */}
              <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-12">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                />
              </div>

              {/* Article Content */}
              <div className="prose prose-gray max-w-none mb-12">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">{post.excerpt}</p>

                {/* Mock content - ในการใช้งานจริงจะมาจากฐานข้อมูล */}
                <h2>เนื้อหาบทความ</h2>
                <p>
                  เนื้อหาของบทความจะถูกโหลดจากฐานข้อมูล (Excel Online) ซึ่งจะรวมถึงข้อมูลที่สมบูรณ์และสามารถแก้ไขได้จาก Admin Dashboard
                </p>
                <p>
                  ในระบบที่สมบูรณ์ บทความนี้จะมีเนื้อหาที่ครบถ้วน รวมถึงรูปภาพประกอบ วิดีโอ และข้อมูลที่เป็นประโยชน์ต่อผู้อ่าน
                  โดยสามารถจัดการผ่านระบบ CMS ที่เชื่อมต่อกับ Excel Online
                </p>

                <h3>ประโยชน์ของบทความนี้</h3>
                <ul>
                  <li>ให้ความรู้ที่ถูกต้องและทันสมัย</li>
                  <li>อ้างอิงจากมาตรฐานสากล</li>
                  <li>เขียนโดยผู้เชี่ยวชาญที่มีประสบการณ์</li>
                  <li>มีตัวอย่างและกรณีศึกษาจริง</li>
                </ul>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8 pb-8 border-b border-border">
                <span className="text-sm font-medium text-muted-foreground mr-2">แท็ก:</span>
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-sm bg-secondary text-secondary-foreground"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Author Info */}
              <div className="bg-secondary/30 rounded-xl p-6 mb-12">
                <h3 className="font-semibold mb-2">เกี่ยวกับผู้เขียน</h3>
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium mb-1">{post.author}</div>
                    <p className="text-sm text-muted-foreground">
                      ผู้เชี่ยวชาญด้านระบบดับเพลิงที่มีประสบการณ์มากกว่า 15 ปี ทำงานกับโครงการระบบดับเพลิงหลากหลายประเภท ทั้งอาคารพาณิชย์
                      โรงงานอุตสาหกรรม และอาคารสูง
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="py-16 bg-secondary/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-8">บทความที่เกี่ยวข้อง</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      href={`/blog/${relatedPost.slug}`}
                      className="group bg-background border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
                    >
                      <div className="relative h-40 overflow-hidden">
                        <Image
                          src={relatedPost.image || "/placeholder.svg"}
                          alt={relatedPost.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {relatedPost.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {relatedPost.readTime}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center bg-primary text-primary-foreground rounded-2xl p-12">
              <h2 className="text-3xl font-bold mb-4">ต้องการคำปรึกษาเพิ่มเติม?</h2>
              <p className="text-lg mb-8 opacity-90">
                ทีมผู้เชี่ยวชาญของเราพร้อมให้คำแนะนำและช่วยเหลือคุณในทุกเรื่องเกี่ยวกับระบบดับเพลิง
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/contact">ติดต่อเรา</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                  asChild
                >
                  <Link href="/blog">อ่านบทความอื่น</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
