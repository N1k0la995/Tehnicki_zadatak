import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  private baseUrl = 'https://dummyjson.com/posts/search';

  constructor(private http: HttpClient) {}

  getPosts(page: number, limit: number = 10, search: string = ''): Observable<any> {
    const skip = (page - 1) * limit;

    let params = new HttpParams()
      .set('limit', limit)
      .set('skip', skip);

    if (search.trim()) {
      params = params.set('q', search.trim());
    }

    return this.http.get<any>(this.baseUrl, { params });
  }
}
