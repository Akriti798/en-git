// client/src/components/GoalSetting.jsx
import { useState } from "react";
import { Card, CardContent, CardTitle, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Target, CheckCircle } from "lucide-react";
import { Badge } from "./ui/badge";

export function GoalSetting({ username }) {
  // Mock State for UI demonstration (replace with API calls later)
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "30-Day Commit Streak",
      progressPercent: 60,
      currentValue: 18,
      targetValue: 30,
      isCompleted: false,
      type: "commit_streak"
    },
    {
      id: 2,
      title: "Learn Rust Basics",
      progressPercent: 100,
      currentValue: "Completed",
      targetValue: "Goal Achieved",
      isCompleted: true,
      type: "learning_goal"
    },
    {
      id: 3,
      title: "Reach 50 Total Stars",
      progressPercent: 35,
      currentValue: 17,
      targetValue: 50,
      isCompleted: false,
      type: "star_count"
    },
  ]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-indigo-500" />
            Your Coding Goals
          </CardTitle>
          <p className="text-sm text-muted-foreground">Set and track your personal development targets.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button className="w-full">Set New Goal (Future API Integration)</Button>
          <div className="space-y-3">
            {goals.map((goal) => (
              <div key={goal.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`font-semibold ${goal.isCompleted ? 'line-through text-green-600' : ''}`}>
                    {goal.title}
                  </h4>
                  {goal.isCompleted ? (
                    <Badge className="bg-green-500 hover:bg-green-600">
                      <CheckCircle className="h-3 w-3 mr-1" /> Achieved
                    </Badge>
                  ) : (
                    <Badge variant="secondary">{goal.type.replace('_', ' ')}</Badge>
                  )}
                </div>
                {!goal.isCompleted && (
                  <>
                    <Progress value={goal.progressPercent} className="h-2 mb-2" />
                    <p className="text-xs text-muted-foreground">
                      Progress: {goal.currentValue} / {goal.targetValue}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
