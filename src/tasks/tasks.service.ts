import { Injectable } from '@nestjs/common';
import { GetTasksQueryDto } from './dto/get-tasks.query.dto';
import { TASKS_MOCK } from './mocks/tasks.mock';
import { Task } from './tasks.types';

type SortableField = 'title' | 'createdAt' | 'updatedAt';

const DATE_FIELDS: ReadonlySet<SortableField> = new Set([
  'createdAt',
  'updatedAt',
]);

function compareTaskField(a: Task, b: Task, field: SortableField): number {
  if (DATE_FIELDS.has(field)) {
    const dateA = a[field] as Date;
    const dateB = b[field] as Date;
    return dateA.getTime() - dateB.getTime();
  }

  const strA = a[field] as string;
  const strB = b[field] as string;
  return strA.localeCompare(strB);
}

@Injectable()
export class TasksService {
  getTasks(query: GetTasksQueryDto) {
    const tasks = [...TASKS_MOCK];
    const { status, tag, q, page, limit, sort, order } = query;

    const filteredTasks = tasks.filter((task) => {
      let statusMatch = true;
      let tagMatch = true;
      let qMatch = true;

      if (status) {
        statusMatch = task.status === status;
      }

      if (tag) {
        tagMatch = task.tags.includes(tag);
      }

      if (q) {
        qMatch =
          task.title.toLowerCase().includes(q.toLowerCase()) ||
          (task.description?.toLowerCase().includes(q.toLowerCase()) ?? false);
      }

      return statusMatch && tagMatch && qMatch;
    });

    const total = filteredTasks.length;

    const meta = {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };

    if (sort) {
      filteredTasks.sort((a, b) => {
        const compare = compareTaskField(a, b, sort);
        return order === 'desc' ? -compare : compare;
      });
    }
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const data = filteredTasks.slice(startIndex, endIndex);
    return { data, meta };
  }
}
