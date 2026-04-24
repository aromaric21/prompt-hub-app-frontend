import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core'
import { Prompt } from '../prompt.model'
import { ButtonModule } from 'primeng/button'
import { TagModule } from 'primeng/tag'
import { CardModule } from 'primeng/card'
import { TextareaModule } from 'primeng/textarea'
import { Router, RouterLink } from '@angular/router'
import { AuthService } from '../../auth/auth-service'
import { PromptService } from '../prompt-service'
import { MessageService } from 'primeng/api'
import { from } from 'rxjs'

@Component({
  selector: 'app-prompt-card',
  imports: [ButtonModule, TagModule, CardModule, TextareaModule, RouterLink],
  templateUrl: './prompt-card.html',
  styleUrl: './prompt-card.scss',
  standalone: true,
})
export class PromptCard {

  messageService = inject(MessageService);
  router = inject(Router);
  promptService = inject(PromptService);
  authService = inject(AuthService)
  prompt = input.required<Prompt>()

  voting = signal(false);
  score = linkedSignal(() => this.prompt().score)
  userVote = linkedSignal(() => (
    this.authService.currentUser() ? this.prompt().userVote:null))

  canEdit = computed(() => {
    const currentUser = this.authService.currentUser();
    return currentUser && this.prompt().author.id === currentUser.id;
  })

  copyToClipboard() {
    from(navigator.clipboard.writeText(this.prompt().content)).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Copié!',
          detail: 'Prompt copié dans le presse-papier',
        })
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erreur',
          detail: 'Impossible de copier le prompt',
        })
      },
    })
  }

  upvote(){
    if (!this.authService.currentUser()) {
      void this.router.navigate(['/auth']);
      return
    }
    this.voting.set(true);
    this.promptService.upvotePrompt(this.prompt().id).subscribe(updatedPrompt => {
      this.score.set(updatedPrompt.score);
      this.userVote.set(updatedPrompt.userVote);
      this.voting.set(false);
      })
  }

  downvote(){
    if (!this.authService.currentUser()) {
      void this.router.navigate(['/auth']);
      return
    }
    this.voting.set(true);
    this.promptService.downvotePrompt(this.prompt().id).subscribe(updatedPrompt => {
      this.score.set(updatedPrompt.score);
      this.userVote.set(updatedPrompt.userVote);
      this.voting.set(false);
    })
  }
}
