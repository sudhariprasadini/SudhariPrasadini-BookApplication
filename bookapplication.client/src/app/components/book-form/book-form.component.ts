import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.css'],
})
export class BookFormComponent implements OnInit {
  book: Partial<Book> = {};
  isEditMode = false;
  editId: number | null = null;

  @Output() bookAdded = new EventEmitter<void>();

  constructor(
    private bookService: BookService,
    private router: Router,
    private route: ActivatedRoute,
    private notification: NotificationService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.editId = +id;

      this.bookService.getBook(this.editId).subscribe({
        next: (book) => {

          this.book = {
            ...book,
            publicationDate: book.publicationDate
              ? (book.publicationDate as string).substring(0, 10)
              : '',
          };
        },
        error: (err) => {
          console.error('Failed to load book', err);
          alert('Could not load book for editing.');
          this.router.navigate(['/']);
        },
      });
    }
  }

  save() {
    if (this.isEditMode && this.editId !== null) {
      this.bookService.updateBook(this.editId, this.book as Book).subscribe({
        next: () => {
          this.notification.show('Book updated successfully!', 'success');
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Update failed', err);
          this.notification.show('Failed to update book.', 'error');
        },
      });
    } else {
      this.bookService.addBook(this.book as Book).subscribe({
        next: (created) => {
          this.book = {};
          this.bookAdded.emit();
          this.notification.show('Book added successfully!', 'success');
          this.router.navigate(['/']); // Navigate back to list
        },
        error: (err) => {
          console.error('Add book failed', err);
          this.notification.show('Failed to add book.', 'error');
        },
      });
    }
  }

  cancel() {
    this.router.navigate(['/']);
  }
}
