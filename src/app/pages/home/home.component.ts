import { Component, OnInit } from '@angular/core';
import { PostsService } from '../../services/post.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-home',
  standalone:false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  selectedPost:Post | null = null;
  posts: Post[] = [];
  page = 1;
  limit = 10;
  total = 0;
  search = '';
  loading = false;
  selectedTag: string | null = null;  
  tags: string[] = ['history', 'american', 'crime', 'magical', 'french']; 

  constructor(private postsService: PostsService) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.loading = true;
    this.postsService.getPosts(this.page, this.limit, this.search)
      .subscribe({
        next: (res) => {
          this.posts = res.posts;
          this.total = res.total;
          this.loading = false;
        },
        error: () => this.loading = false
      });
  }

  changePage(page: number) {
    this.page = page;
    this.loadPosts();
  }

  selectPost(post: Post) {
    this.selectedPost = post;
  }

 hasSelectedTag(post: Post): boolean {
    return this.selectedTag ? post.tags.includes(this.selectedTag) : false;
  }

  totalPages(): number[] {
    const pagesCount = Math.ceil(this.total / this.limit);
    return Array(pagesCount).fill(0).map((x, i) => i + 1);
  }
}
