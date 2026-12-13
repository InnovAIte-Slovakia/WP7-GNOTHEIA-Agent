import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnDestroy, Output, ViewChild } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable, fromEvent } from 'rxjs';
import { distinctUntilChanged, map, skipUntil, takeUntil, tap, throttleTime } from 'rxjs/operators';

// inspired by
// https://stackblitz.com/edit/angular-mousemove-after-mouse-down-betbof

// NTH: implemented as horizontal only, add vertical

@UntilDestroy()
@Component({
  selector: 'app-resizer',
  templateUrl: './resizer.component.html',
  styleUrls: ['./resizer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ResizerComponent implements OnDestroy, AfterViewInit {

  @Input() minWidth = 0;
  @Input() maxWidth = Infinity;
  @Output() xChanged: EventEmitter<number> = new EventEmitter<number>();

  @ViewChild('resizer') resizer: ElementRef;
  private mousedown$: Observable<MouseEvent>;
  private mouseup$: Observable<MouseEvent>;
  private resizeSub: any;
  private resizerElement: any;

  ngAfterViewInit(): void {
    this.resizerElement = this.resizer.nativeElement;
    this.mousedown$ = fromEvent<MouseEvent>(this.resizerElement, 'mousedown');
    this.mouseup$ = fromEvent<MouseEvent>(document, 'mouseup');
    this.mouseup$
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.unregisterResize();
        this.registerResize();
      });
    this.registerResize();
  }

  private unregisterResize() {
    try {
      this.resizeSub.unsubscribe();
    } catch (err) { /* */ } finally { /* */ }
  }

  private registerResize() {
    let mousemove$ = fromEvent<MouseEvent>(document, 'mousemove');
    mousemove$ = mousemove$.pipe(skipUntil(this.mousedown$));
    mousemove$ = mousemove$.pipe(takeUntil(this.mouseup$));
    this.resizeSub = mousemove$.pipe(
      untilDestroyed(this),
      tap((e) => e.preventDefault()), // page text selection occurs when draging
      throttleTime(50),
      map((e) => e.clientX),
      distinctUntilChanged()
    ).subscribe((clientX: number) => {
      clientX = Math.max(clientX, this.minWidth);
      clientX = Math.min(clientX, this.maxWidth);
      this.xChanged.emit(clientX);
    });
  }

  public ngOnDestroy(): void {
    this.unregisterResize();
  }
}
