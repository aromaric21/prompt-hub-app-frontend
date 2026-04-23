import { Component, computed, inject, input } from '@angular/core'
import { Prompt } from '../prompt.model'
import { ButtonModule } from 'primeng/button'
import { TagModule } from 'primeng/tag'
import { CardModule } from 'primeng/card'
import { TextareaModule } from 'primeng/textarea'
import { RouterLink } from '@angular/router'
import { AuthService } from '../../auth/auth-service'

@Component({
  selector: 'app-prompt-card',
  imports: [ButtonModule, TagModule, CardModule, TextareaModule, RouterLink],
  templateUrl: './prompt-card.html',
  styleUrl: './prompt-card.scss',
  standalone: true,
})
export class PromptCard {

  authService = inject(AuthService)
  prompt = input.required<Prompt>()

  canEdit = computed(() => {
    const currentUser = this.authService.currentUser();
    return currentUser && this.prompt().author.id === currentUser.id;
  })

  copyToClipboard() {
    void navigator.clipboard.writeText(this.prompt().content)
  }
}
