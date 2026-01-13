import { ApiExpose } from "@common/decorators/api-expose.decorator";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";

import { SurveyCaseResponseDto } from "./survey-case-response.dto";

export class SurveyCaseDashboardResponseDto {
  @ApiProperty({ description: "Counts of survey cases by status", example: { active: 10, completed: 5, canceled: 2 } })
  @ApiExpose()
  countsByStatus: { [key: string]: number };

  @ApiProperty({ description: "Counts of survey cases by appointment date", example: { today: 3, tomorrow: 4, overdue: 2, total: 20 } })
  @ApiExpose()
  countsByAppointmentDate: { today: number; tomorrow: number; overdue: number; total: number };

  @ApiProperty({ description: "Total number of survey cases", example: 17 })
  @ApiExpose()
  total: number;

  @ApiProperty({ description: "Number of resubmissions", example: 3 })
  @ApiExpose()
  resubmissions: number;

  @ApiProperty({ type: SurveyCaseResponseDto, description: "List of survey cases" })
  @ApiExpose()
  @Type(() => SurveyCaseResponseDto)
  list: SurveyCaseResponseDto[];
}
