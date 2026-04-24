import { inject, Injectable } from '@angular/core'
import { Prompt } from './prompt.model'
import { HttpClient } from '@angular/common/http'
import { environment } from '../../environments/environment.development'

@Injectable({
  providedIn: 'root',
})
export class PromptService {
  httpClient = inject(HttpClient)
  baseUrl = environment.apiUrl + 'prompts'

  // Display promptList
  getPrompts() {
    return this.httpClient.get<Prompt[]>(this.baseUrl)
  }

  // Get a prompt
  getPrompt(promptId: number) {
    return this.httpClient.get<Prompt>(`${this.baseUrl}/${promptId}`)
  }

  // Create a prompt
  createPrompt(prompt: { title: string; content: string; categoryId: number }) {
    return this.httpClient.post<Prompt>(this.baseUrl, prompt)
  }

  // Update a prompt
  updatePrompt(promptId: number, prompt: { title: string; content: string; categoryId: number }) {
    return this.httpClient.put<Prompt>(`${this.baseUrl}/${promptId}`, prompt)
  }

  // Delete a prompt
  deletePrompt(promptId: number) {
    return this.httpClient.delete<void>(`${this.baseUrl}/${promptId}`)
  }

  upvotePrompt(promptId: number) {
    return this.httpClient.post<Prompt>(`${this.baseUrl}/${promptId}/upvote`, null)
  }

  downvotePrompt(promptId: number) {
    return this.httpClient.post<Prompt>(`${this.baseUrl}/${promptId}/downvote`, null)
  }
}
