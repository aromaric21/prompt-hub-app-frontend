import { Component, inject, signal } from '@angular/core'
import { PromptCard } from '../prompt-card/prompt-card'
import { PromptService } from '../prompt-service'
import { Prompt } from '../prompt.model'


@Component({
  selector: 'app-prompt-list',
  imports: [PromptCard],
  templateUrl: './prompt-list.html',
  styleUrl: './prompt-list.scss',
  standalone: true,
})
export class PromptList {

  promptService = inject(PromptService);

  prompts= signal<Prompt[]>([]);

  constructor() {
    console.log('Constructor');
    this.promptService.getPrompts().subscribe(prompts => {
      console.log(prompts);
      this.prompts.set(prompts);
    });
  }
}
