import { TestBed } from '@angular/core/testing';
import { MessageService } from 'primeng/api';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;
  let messages: jasmine.SpyObj<MessageService>;

  beforeEach(() => {
    messages = jasmine.createSpyObj<MessageService>('MessageService', ['add']);
    TestBed.configureTestingModule({
      providers: [NotificationService, { provide: MessageService, useValue: messages }]
    });
    service = TestBed.inject(NotificationService);
  });

  it('sends success toasts', () => {
    service.success('Saved');
    expect(messages.add).toHaveBeenCalledWith(jasmine.objectContaining({ severity: 'success', detail: 'Saved' }));
  });

  it('sends error toasts', () => {
    service.error('Failed');
    expect(messages.add).toHaveBeenCalledWith(jasmine.objectContaining({ severity: 'error', detail: 'Failed' }));
  });
});
