from django.db import models
from datetime import datetime

# Create your models here.

class Question(models.Model):
    question_text = models.CharField(max_length=200)
                                    # column name
    pub_date = models.DateTimeField("date published")

    def was_published_recently(self):
        return self.pub_date >= timezone.now() - datetime.timedelta(days=1)

    def __str__(self):
        return self.question_text


class User(models.Model):
    # django calculates auto... using timezone.now() separately for each field, which means when they are first created, they technically will have different timestamps of a few microseconds
    date_created = models.DateTimeField(auto_now_add=True)
    date_updated = models.DateTimeField(auto_now=True)

    name = models.CharField(max)

