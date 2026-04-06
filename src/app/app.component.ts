import { Component, inject, signal, Signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { Observable, of, map } from 'rxjs';
import { AsyncPipe } from "@angular/common";
import { MatTableModule } from "@angular/material/table";
import { toSignal } from '@angular/core/rxjs-interop';

export interface FormRow {
  name: string,
  email: String,
  attending: number,
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatTableModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'forms-2001';
  private firestore = inject(Firestore);
  items$: Observable<FormRow[]> = of();
  columnNames = ["name", "email", "attending"];
  attendingMap: Map<number, string> = new Map(
  [
    [0, "Ne prisustvuje"],
    [4, "Prisustvuje"]
  ]);

  constructor() {
    const itemCollection = collection(this.firestore, 'form-data');
    this.items$ = collectionData(itemCollection, { idField: 'id' }) as Observable<FormRow[]>;
  }
}
