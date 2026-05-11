export const combineDateAndTime = (date, time) => {

    const [hours, minutes] = time.split(':').map(Number)
    const result = new Date(date)

    result.setUTCHours (hours, minutes, 0, 0)

    return result

}

export const addMinutes = (date, minutes) => {

    return new Date (date.getTime() + minutes * 60000)

}
