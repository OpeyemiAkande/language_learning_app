import LessonContent from "@/components/lesson/LessonContent";
import VocabularyIntroScreen from "@/components/lesson/VocabularyIntroScreen";
import {COURSE_DATA} from "@/constants/CourseData";
import {Colors} from "@/constants/theme";
import {Redirect, useLocalSearchParams} from "expo-router";
import {useState} from "react";
import {StyleSheet, useColorScheme} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";

export default function PractiseScreen() {
  const {lessonId} = useLocalSearchParams<{lessonId: string}>();
  const [isStudyingVocabulary, setIsStudyingVocabulary] = useState(true);
  const colors = Colors[useColorScheme() || "light"];

  const allLessons = COURSE_DATA.chapters.flatMap((c) =>
    c.review ? [...c.lessons, c.review] : c.lessons
  );

  const currentLesson = allLessons.find((l) => l.id === lessonId);

  const questions = currentLesson ? currentLesson.questions : [];

  if (questions.length === 0) {
    return <Redirect href="/(tabs)/lessons" />;
  }

  if (isStudyingVocabulary) {
    return (
      <SafeAreaView
        style={[styles.container, {backgroundColor: colors.background}]}
      >
        <VocabularyIntroScreen
          key={lessonId}
          questions={questions}
          onStartLesson={() => setIsStudyingVocabulary(false)}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: colors.background}]}
    >
      <LessonContent questions={questions} lessonId={lessonId} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
