import { inject, Injectable } from '@angular/core'
import { Prompt } from './prompt.model'
import { HttpClient } from '@angular/common/http'
import { environment } from '../../environments/environment.development'

@Injectable({
  providedIn: 'root',
})
export class PromptService {

  httpClient = inject(HttpClient);
  baseUrl = environment.apiUrl + 'prompts';

  getPrompts() {
    return this.httpClient.get<Prompt[]>(this.baseUrl );
  }
}
